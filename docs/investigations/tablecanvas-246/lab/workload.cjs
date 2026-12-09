function workload({mode,profile}) {
  const heavy=Boolean(profile), software=profile==='heavy-sw';
  const cpu=mode==='CPU'||mode==='CPU+GPU', gpu=mode.includes('GPU');
  const s={mode,frames:0,cpuMs:0,losses:0,draws:0,textures:0,elapsed:0};
  let gl,tex=[],fb,pr,buf,raf;
  if(gpu) {
    const c=document.createElement('canvas');
    gl=c.getContext('webgl',{antialias:false});
    if(!gl) throw Error('WebGL unavailable');
    c.addEventListener('webglcontextlost',()=>s.losses++);
    const info=gl.getExtension('WEBGL_debug_renderer_info');
    s.renderer=info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);
    const shaders=[
      [gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'],
      [gl.FRAGMENT_SHADER,'precision mediump float;uniform float k;void main(){vec2 v=gl_FragCoord.xy*.01;for(int i=0;i<8;i++){v=sin(v.yx+v+k);}gl_FragColor=vec4(v*.45+.5,.4,1.);}']
    ];
    pr=gl.createProgram();
    for(const [type,src] of shaders){const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(pr,sh);gl.deleteShader(sh);}
    gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
    gl.useProgram(pr);buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    const edge=heavy?2048:1024,count=heavy&&!software?32:8;
    s.nominalMiB=count*edge*edge*4/1048576;
    for(let i=0;i<count;i++){const t=gl.createTexture();tex.push(t);gl.bindTexture(gl.TEXTURE_2D,t);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,edge,edge,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) throw Error('Framebuffer incomplete');
      gl.clearColor(.2,.3,.4,1);gl.clear(gl.COLOR_BUFFER_BIT);
      if(heavy){
        gl.viewport(0,0,edge,edge);gl.uniform1f(gl.getUniformLocation(pr,'k'),i*.05);
        gl.drawArrays(gl.TRIANGLES,0,3);gl.readPixels(350,350,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
      }
    }
    s.textures=tex.length;
    const span=heavy&&!software?2048:768;
    gl.viewport(0,0,span,span);
  }
  const start=performance.now(),pixel=new Uint8Array(4);
  function tick() {
    if(cpu) {
      const t=performance.now();let v=s.frames+.5;
      while(performance.now()-t<(heavy?32:9)){for(let i=0;i<160;i++) v=Math.sin(v+i);}
      s.cpuMs+=performance.now()-t;s.checksum=v;
    }
    if(gl&&!gl.isContextLost()){
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex[s.frames%tex.length],0);
      gl.uniform1f(gl.getUniformLocation(pr,'k'),s.frames*.025);gl.drawArrays(gl.TRIANGLES,0,3);
      gl.readPixels(350,350,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);s.draws++;s.lastPixel=[...pixel];
    }
    s.frames++;s.elapsed=performance.now()-start;
    if(s.elapsed<(heavy?22000:12000)) raf=requestAnimationFrame(tick);
  }
  window.endLoad=()=>{
    cancelAnimationFrame(raf);
    if(gl){s.glError=gl.getError();tex.forEach(t=>gl.deleteTexture(t));gl.deleteBuffer(buf);gl.deleteProgram(pr);gl.deleteFramebuffer(fb);}
    delete window.endLoad;return s;
  };
  tick();
}
module.exports=workload;
