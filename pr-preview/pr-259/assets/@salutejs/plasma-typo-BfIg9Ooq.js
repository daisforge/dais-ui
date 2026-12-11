import{n as e}from"../rolldown-runtime-DUjHZjTj.js";import{a as t,n}from"../styled-components-BR8uPNJ7.js";var r,i,a,o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{t(),r=function(e,t){return Object.defineProperty?Object.defineProperty(e,"raw",{value:t}):e.raw=t,e},i=function(){return i=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n],t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e},i.apply(this,arguments)},a=function(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols==`function`)for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n},o=function(e,t,n){if(n||arguments.length===2)for(var r=0,i=t.length,a;r<i;r++)(a||!(r in t))&&(a||=Array.prototype.slice.call(t,0,r),a[r]=t[r]);return e.concat(a||Array.prototype.slice.call(t))},s=function(e){return Object.entries(e).reduce(function(e,t){var n=t[0],r=t[1];return Object.entries(r).forEach(function(t){var r=t[0],i=t[1];e[`--plasma-typo-${n}-${r}`]=i}),e},{})},c=[`font-family`,`font-size`,`font-style`,`font-weight`,`letter-spacing`,`line-height`],l=function(e,t,n){return t===void 0&&(t=``),n===void 0&&(n=``),Object.entries(e).reduce(function(e,r){var i=r[0],o=r[1],s=o.name,l=a(o,[`name`]),u=`--${t}typo-${i}`,d=`--${n}typo-${s}`;return c.forEach(function(t){e[`${u}-${t}`]=`var(${d}-${t})`}),Object.entries(l).forEach(function(t){var n=t[0],r=t[1];e[`${u}-${n}`]=r}),e},{})},u=function(){return o([],[...arguments],!0).reduce(function(e,t){return Object.entries(t).reduce(function(e,t){var n,r=t[0],a=t[1];return i(i({},e),(n={},n[r]=i(i({},e[r]),a),n))},e)},{})},d=function(e){var t=e.displayFontFamily,i=e.textFontFamily,a=e.typoS,o=e.typoM,c=e.typoL;return function(e){var l=e.deviceScale,u=l===void 0?1:l,d=e.breakWord,_=d===void 0||d;return n(g||=r([`
            :root {
                --plasma-typo-display-font-family: '`,`', '`,`', sans-serif;
                --plasma-typo-text-font-family: '`,`', '`,`', sans-serif;
                --plasma-typo-dspl-l-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-dspl-l-font-style: normal;
                --plasma-typo-dspl-l-letter-spacing: normal;
                --plasma-typo-dspl-m-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-dspl-m-font-style: normal;
                --plasma-typo-dspl-m-letter-spacing: normal;
                --plasma-typo-dspl-s-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-dspl-s-font-style: normal;
                --plasma-typo-dspl-s-letter-spacing: normal;
                --plasma-typo-h1-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-h1-font-style: normal;
                --plasma-typo-h1-letter-spacing: normal;
                --plasma-typo-h2-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-h2-font-style: normal;
                --plasma-typo-h2-letter-spacing: normal;
                --plasma-typo-h3-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-h3-font-style: normal;
                --plasma-typo-h3-letter-spacing: normal;
                --plasma-typo-h4-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-h4-font-style: normal;
                --plasma-typo-h4-letter-spacing: normal;
                --plasma-typo-h5-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-h5-font-style: normal;
                --plasma-typo-h5-letter-spacing: normal;
                --plasma-typo-body-l-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-body-l-font-style: normal;
                --plasma-typo-body-l-letter-spacing: -0.02em;
                --plasma-typo-body-m-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-body-m-font-style: normal;
                --plasma-typo-body-m-letter-spacing: -0.02em;
                --plasma-typo-body-s-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-body-s-font-style: normal;
                --plasma-typo-body-s-letter-spacing: -0.02em;
                --plasma-typo-body-xs-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-body-xs-font-style: normal;
                --plasma-typo-body-xs-letter-spacing: -0.02em;
                --plasma-typo-body-xxs-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-body-xxs-font-style: normal;
                --plasma-typo-body-xxs-letter-spacing: -0.02em;
                --plasma-typo-text-l-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-text-l-font-style: normal;
                --plasma-typo-text-l-letter-spacing: -0.02em;
                --plasma-typo-text-m-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-text-m-font-style: normal;
                --plasma-typo-text-m-letter-spacing: -0.02em;
                --plasma-typo-text-s-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-text-s-font-style: normal;
                --plasma-typo-text-s-letter-spacing: -0.02em;
                --plasma-typo-text-xs-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-text-xs-font-style: normal;
                --plasma-typo-text-xs-letter-spacing: -0.02em;

                font-size: `,`px;

                `,`

                `,`

                `,`

                `,`
            }
        `],[`
            :root {
                --plasma-typo-display-font-family: '`,`', '`,`', sans-serif;
                --plasma-typo-text-font-family: '`,`', '`,`', sans-serif;
                --plasma-typo-dspl-l-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-dspl-l-font-style: normal;
                --plasma-typo-dspl-l-letter-spacing: normal;
                --plasma-typo-dspl-m-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-dspl-m-font-style: normal;
                --plasma-typo-dspl-m-letter-spacing: normal;
                --plasma-typo-dspl-s-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-dspl-s-font-style: normal;
                --plasma-typo-dspl-s-letter-spacing: normal;
                --plasma-typo-h1-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-h1-font-style: normal;
                --plasma-typo-h1-letter-spacing: normal;
                --plasma-typo-h2-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-h2-font-style: normal;
                --plasma-typo-h2-letter-spacing: normal;
                --plasma-typo-h3-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-h3-font-style: normal;
                --plasma-typo-h3-letter-spacing: normal;
                --plasma-typo-h4-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-h4-font-style: normal;
                --plasma-typo-h4-letter-spacing: normal;
                --plasma-typo-h5-font-family: var(--plasma-typo-display-font-family);
                --plasma-typo-h5-font-style: normal;
                --plasma-typo-h5-letter-spacing: normal;
                --plasma-typo-body-l-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-body-l-font-style: normal;
                --plasma-typo-body-l-letter-spacing: -0.02em;
                --plasma-typo-body-m-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-body-m-font-style: normal;
                --plasma-typo-body-m-letter-spacing: -0.02em;
                --plasma-typo-body-s-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-body-s-font-style: normal;
                --plasma-typo-body-s-letter-spacing: -0.02em;
                --plasma-typo-body-xs-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-body-xs-font-style: normal;
                --plasma-typo-body-xs-letter-spacing: -0.02em;
                --plasma-typo-body-xxs-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-body-xxs-font-style: normal;
                --plasma-typo-body-xxs-letter-spacing: -0.02em;
                --plasma-typo-text-l-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-text-l-font-style: normal;
                --plasma-typo-text-l-letter-spacing: -0.02em;
                --plasma-typo-text-m-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-text-m-font-style: normal;
                --plasma-typo-text-m-letter-spacing: -0.02em;
                --plasma-typo-text-s-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-text-s-font-style: normal;
                --plasma-typo-text-s-letter-spacing: -0.02em;
                --plasma-typo-text-xs-font-family: var(--plasma-typo-text-font-family);
                --plasma-typo-text-xs-font-style: normal;
                --plasma-typo-text-xs-letter-spacing: -0.02em;

                font-size: `,`px;

                `,`

                `,`

                `,`

                `,`
            }
        `]),t,t?.split(` `).join(``),i,i?.split(` `).join(``),16*u,_&&n(f||=r([`
                        --plasma-typo-overflow-wrap: break-word;
                        --plasma-typo-hyphens: auto;
                    `],[`
                        --plasma-typo-overflow-wrap: break-word;
                        --plasma-typo-hyphens: auto;
                    `])),a&&n(p||=r([`
                        @media (max-width: `,`px) {
                            `,`
                        }
                    `],[`
                        @media (max-width: `,`px) {
                            `,`
                        }
                    `]),559*u,s(a)),o&&n(m||=r([`
                        @media (min-width: `,`px) and (max-width: `,`px) {
                            `,`
                        }
                    `],[`
                        @media (min-width: `,`px) and (max-width: `,`px) {
                            `,`
                        }
                    `]),560*u,959*u,s(o)),c&&n(h||=r([`
                        @media (min-width: `,`px) {
                            `,`
                        }
                    `],[`
                        @media (min-width: `,`px) {
                            `,`
                        }
                    `]),960*u,s(c)))}}})))()}var v,y;function b(){return(b=e((()=>{_(),v={display1:{name:`dspl-l`,"font-weight":`600`},display2:{name:`dspl-m`,"font-weight":`600`},display3:{name:`dspl-s`,"font-weight":`600`},headline1:{name:`h1`,"font-weight":`600`},headline2:{name:`h2`,"font-weight":`600`},headline3:{name:`h3`,"font-weight":`600`},headline4:{name:`h3`,"font-weight":`600`},body1:{name:`body-m`,"font-weight":`400`},body2:{name:`body-m`,"font-weight":`600`},body3:{name:`body-m`,"font-weight":`600`},paragraph1:{name:`text-m`,"font-weight":`400`},paragraph2:{name:`text-m`,"font-weight":`600`},footnote1:{name:`body-s`,"font-weight":`400`},footnote2:{name:`body-s`,"font-weight":`600`},button1:{name:`body-m`,"font-weight":`600`},button2:{name:`body-s`,"font-weight":`600`},caption:{name:`body-xs`,"font-weight":`400`}},y={":root":l(v,`plasma-`,`plasma-`)},l(v,`plasma-`)})))()}var x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{_(),x={"dspl-l":{"font-size":`5.5rem`,"font-weight":`300`,"line-height":`5.75rem`},"dspl-l-bold":{"font-size":`5.5rem`,"font-weight":`600`,"line-height":`5.75rem`},"dspl-l-medium":{"font-size":`5.5rem`,"font-weight":`500`,"line-height":`5.75rem`},"dspl-m":{"font-size":`3.5rem`,"font-weight":`300`,"line-height":`3.875rem`},"dspl-m-bold":{"font-size":`3.5rem`,"font-weight":`600`,"line-height":`3.875rem`},"dspl-m-medium":{"font-size":`3.5rem`,"font-weight":`500`,"line-height":`3.875rem`},"dspl-s":{"font-size":`2.5rem`,"font-weight":`300`,"line-height":`2.875rem`},"dspl-s-bold":{"font-size":`2.5rem`,"font-weight":`600`,"line-height":`2.875rem`},"dspl-s-medium":{"font-size":`2.5rem`,"font-weight":`500`,"line-height":`2.875rem`},h1:{"font-size":`1.75rem`,"font-weight":`400`,"line-height":`2.125rem`},"h1-bold":{"font-size":`1.75rem`,"font-weight":`600`,"line-height":`2.125rem`},"h1-medium":{"font-size":`1.75rem`,"font-weight":`500`,"line-height":`2.125rem`},h2:{"font-size":`1.5rem`,"font-weight":`400`,"line-height":`1.875rem`},"h2-bold":{"font-size":`1.5rem`,"font-weight":`600`,"line-height":`1.875rem`},"h2-medium":{"font-size":`1.5rem`,"font-weight":`500`,"line-height":`1.875rem`},h3:{"font-size":`1.25rem`,"font-weight":`400`,"line-height":`1.625rem`},"h3-bold":{"font-size":`1.25rem`,"font-weight":`600`,"line-height":`1.625rem`},"h3-medium":{"font-size":`1.25rem`,"font-weight":`500`,"line-height":`1.625rem`},h4:{"font-size":`1.125rem`,"font-weight":`400`,"line-height":`1.5rem`},"h4-bold":{"font-size":`1.125rem`,"font-weight":`600`,"line-height":`1.5rem`},"h4-medium":{"font-size":`1.125rem`,"font-weight":`500`,"line-height":`1.5rem`},h5:{"font-size":`1rem`,"font-weight":`400`,"line-height":`1.375rem`},"h5-bold":{"font-size":`1rem`,"font-weight":`600`,"line-height":`1.375rem`},"h5-medium":{"font-size":`1rem`,"font-weight":`500`,"line-height":`1.375rem`},"body-l":{"font-size":`1.125rem`,"font-weight":`400`,"line-height":`1.375rem`},"body-l-bold":{"font-size":`1.125rem`,"font-weight":`600`,"line-height":`1.375rem`},"body-l-medium":{"font-size":`1.125rem`,"font-weight":`500`,"line-height":`1.375rem`},"body-m":{"font-size":`1rem`,"font-weight":`400`,"line-height":`1.25rem`},"body-m-bold":{"font-size":`1rem`,"font-weight":`600`,"line-height":`1.25rem`},"body-m-medium":{"font-size":`1rem`,"font-weight":`500`,"line-height":`1.25rem`},"body-s":{"font-size":`0.875rem`,"font-weight":`400`,"line-height":`1.125rem`},"body-s-bold":{"font-size":`0.875rem`,"font-weight":`600`,"line-height":`1.125rem`},"body-s-medium":{"font-size":`0.875rem`,"font-weight":`500`,"line-height":`1.125rem`},"body-xs":{"font-size":`0.75rem`,"font-weight":`400`,"line-height":`0.875rem`},"body-xs-bold":{"font-size":`0.75rem`,"font-weight":`600`,"line-height":`0.875rem`},"body-xs-medium":{"font-size":`0.75rem`,"font-weight":`500`,"line-height":`0.875rem`},"body-xxs":{"font-size":`0.625rem`,"font-weight":`400`,"line-height":`0.75rem`},"body-xxs-bold":{"font-size":`0.625rem`,"font-weight":`600`,"line-height":`0.75rem`},"body-xxs-medium":{"font-size":`0.625rem`,"font-weight":`500`,"line-height":`0.75rem`},"text-l":{"font-size":`1.125rem`,"font-weight":`400`,"line-height":`1.625rem`},"text-l-bold":{"font-size":`1.125rem`,"font-weight":`600`,"line-height":`1.625rem`},"text-l-medium":{"font-size":`1.125rem`,"font-weight":`500`,"line-height":`1.625rem`},"text-m":{"font-size":`1rem`,"font-weight":`400`,"line-height":`1.5rem`},"text-m-bold":{"font-size":`1rem`,"font-weight":`600`,"line-height":`1.5rem`},"text-m-medium":{"font-size":`1rem`,"font-weight":`500`,"line-height":`1.5rem`},"text-s":{"font-size":`0.875rem`,"font-weight":`400`,"line-height":`1.25rem`},"text-s-bold":{"font-size":`0.875rem`,"font-weight":`600`,"line-height":`1.25rem`},"text-s-medium":{"font-size":`0.875rem`,"font-weight":`500`,"line-height":`1.25rem`},"text-xs":{"font-size":`0.75rem`,"font-weight":`400`,"line-height":`1rem`},"text-xs-bold":{"font-size":`0.75rem`,"font-weight":`600`,"line-height":`1rem`},"text-xs-medium":{"font-size":`0.75rem`,"font-weight":`500`,"line-height":`1rem`}},S={"dspl-l":{"font-size":`7rem`,"font-weight":`300`,"line-height":`7rem`},"dspl-l-bold":{"font-size":`7rem`,"font-weight":`600`,"line-height":`7rem`},"dspl-l-medium":{"font-size":`7rem`,"font-weight":`500`,"line-height":`7rem`},"dspl-m":{"font-size":`4.5rem`,"font-weight":`300`,"line-height":`4.75rem`},"dspl-m-bold":{"font-size":`4.5rem`,"font-weight":`600`,"line-height":`4.75rem`},"dspl-m-medium":{"font-size":`4.5rem`,"font-weight":`500`,"line-height":`4.75rem`},"dspl-s":{"font-size":`3rem`,"font-weight":`300`,"line-height":`3.375rem`},"dspl-s-bold":{"font-size":`3rem`,"font-weight":`600`,"line-height":`3.375rem`},"dspl-s-medium":{"font-size":`3rem`,"font-weight":`500`,"line-height":`3.375rem`},h1:{"font-size":`2.5rem`,"font-weight":`400`,"line-height":`2.875rem`},"h1-bold":{"font-size":`2.5rem`,"font-weight":`600`,"line-height":`2.875rem`},"h1-medium":{"font-size":`2.5rem`,"font-weight":`500`,"line-height":`2.875rem`},h2:{"font-size":`1.75rem`,"font-weight":`400`,"line-height":`2.125rem`},"h2-bold":{"font-size":`1.75rem`,"font-weight":`600`,"line-height":`2.125rem`},"h2-medium":{"font-size":`1.75rem`,"font-weight":`500`,"line-height":`2.125rem`},h3:{"font-size":`1.25rem`,"font-weight":`400`,"line-height":`1.625rem`},"h3-bold":{"font-size":`1.25rem`,"font-weight":`600`,"line-height":`1.625rem`},"h3-medium":{"font-size":`1.25rem`,"font-weight":`500`,"line-height":`1.625rem`},h4:{"font-size":`1.125rem`,"font-weight":`400`,"line-height":`1.5rem`},"h4-bold":{"font-size":`1.125rem`,"font-weight":`600`,"line-height":`1.5rem`},"h4-medium":{"font-size":`1.125rem`,"font-weight":`500`,"line-height":`1.5rem`},h5:{"font-size":`1rem`,"font-weight":`400`,"line-height":`1.375rem`},"h5-bold":{"font-size":`1rem`,"font-weight":`600`,"line-height":`1.375rem`},"h5-medium":{"font-size":`1rem`,"font-weight":`500`,"line-height":`1.375rem`},"body-l":{"font-size":`1.125rem`,"font-weight":`400`,"line-height":`1.375rem`},"body-l-bold":{"font-size":`1.125rem`,"font-weight":`600`,"line-height":`1.375rem`},"body-l-medium":{"font-size":`1.125rem`,"font-weight":`500`,"line-height":`1.375rem`},"body-m":{"font-size":`1rem`,"font-weight":`400`,"line-height":`1.25rem`},"body-m-bold":{"font-size":`1rem`,"font-weight":`600`,"line-height":`1.25rem`},"body-m-medium":{"font-size":`1rem`,"font-weight":`500`,"line-height":`1.25rem`},"body-s":{"font-size":`0.875rem`,"font-weight":`400`,"line-height":`1.125rem`},"body-s-bold":{"font-size":`0.875rem`,"font-weight":`600`,"line-height":`1.125rem`},"body-s-medium":{"font-size":`0.875rem`,"font-weight":`500`,"line-height":`1.125rem`},"body-xs":{"font-size":`0.75rem`,"font-weight":`400`,"line-height":`0.875rem`},"body-xs-bold":{"font-size":`0.75rem`,"font-weight":`600`,"line-height":`0.875rem`},"body-xs-medium":{"font-size":`0.75rem`,"font-weight":`500`,"line-height":`0.875rem`},"body-xxs":{"font-size":`0.625rem`,"font-weight":`400`,"line-height":`0.75rem`},"body-xxs-bold":{"font-size":`0.625rem`,"font-weight":`600`,"line-height":`0.75rem`},"body-xxs-medium":{"font-size":`0.625rem`,"font-weight":`500`,"line-height":`0.75rem`},"text-l":{"font-size":`1.25rem`,"font-weight":`400`,"line-height":`1.75rem`},"text-l-bold":{"font-size":`1.25rem`,"font-weight":`600`,"line-height":`1.75rem`},"text-l-medium":{"font-size":`1.25rem`,"font-weight":`500`,"line-height":`1.75rem`},"text-m":{"font-size":`1rem`,"font-weight":`400`,"line-height":`1.5rem`},"text-m-bold":{"font-size":`1rem`,"font-weight":`600`,"line-height":`1.5rem`},"text-m-medium":{"font-size":`1rem`,"font-weight":`500`,"line-height":`1.5rem`},"text-s":{"font-size":`0.875rem`,"font-weight":`400`,"line-height":`1.25rem`},"text-s-bold":{"font-size":`0.875rem`,"font-weight":`600`,"line-height":`1.25rem`},"text-s-medium":{"font-size":`0.875rem`,"font-weight":`500`,"line-height":`1.25rem`},"text-xs":{"font-size":`0.75rem`,"font-weight":`400`,"line-height":`1rem`},"text-xs-bold":{"font-size":`0.75rem`,"font-weight":`600`,"line-height":`1rem`},"text-xs-medium":{"font-size":`0.75rem`,"font-weight":`500`,"line-height":`1rem`}},C={"dspl-l":{"font-size":`8rem`,"font-weight":`300`,"line-height":`8rem`},"dspl-l-bold":{"font-size":`8rem`,"font-weight":`600`,"line-height":`8rem`},"dspl-l-medium":{"font-size":`8rem`,"font-weight":`500`,"line-height":`8rem`},"dspl-m":{"font-size":`5.5rem`,"font-weight":`300`,"line-height":`5.75rem`},"dspl-m-bold":{"font-size":`5.5rem`,"font-weight":`600`,"line-height":`5.75rem`},"dspl-m-medium":{"font-size":`5.5rem`,"font-weight":`500`,"line-height":`5.75rem`},"dspl-s":{"font-size":`4rem`,"font-weight":`300`,"line-height":`4.25rem`},"dspl-s-bold":{"font-size":`4rem`,"font-weight":`600`,"line-height":`4.25rem`},"dspl-s-medium":{"font-size":`4rem`,"font-weight":`500`,"line-height":`4.25rem`},h1:{"font-size":`3rem`,"font-weight":`400`,"line-height":`3.375rem`},"h1-bold":{"font-size":`3rem`,"font-weight":`600`,"line-height":`3.375rem`},"h1-medium":{"font-size":`3rem`,"font-weight":`500`,"line-height":`3.375rem`},h2:{"font-size":`2rem`,"font-weight":`400`,"line-height":`2.375rem`},"h2-bold":{"font-size":`2rem`,"font-weight":`600`,"line-height":`2.375rem`},"h2-medium":{"font-size":`2rem`,"font-weight":`500`,"line-height":`2.375rem`},h3:{"font-size":`1.5rem`,"font-weight":`400`,"line-height":`1.875rem`},"h3-bold":{"font-size":`1.5rem`,"font-weight":`600`,"line-height":`1.875rem`},"h3-medium":{"font-size":`1.5rem`,"font-weight":`500`,"line-height":`1.875rem`},h4:{"font-size":`1.25rem`,"font-weight":`400`,"line-height":`1.625rem`},"h4-bold":{"font-size":`1.25rem`,"font-weight":`600`,"line-height":`1.625rem`},"h4-medium":{"font-size":`1.25rem`,"font-weight":`500`,"line-height":`1.625rem`},h5:{"font-size":`1.125rem`,"font-weight":`400`,"line-height":`1.5rem`},"h5-bold":{"font-size":`1.125rem`,"font-weight":`600`,"line-height":`1.5rem`},"h5-medium":{"font-size":`1.125rem`,"font-weight":`500`,"line-height":`1.5rem`},"body-l":{"font-size":`1.125rem`,"font-weight":`400`,"line-height":`1.375rem`},"body-l-bold":{"font-size":`1.125rem`,"font-weight":`600`,"line-height":`1.375rem`},"body-l-medium":{"font-size":`1.125rem`,"font-weight":`500`,"line-height":`1.375rem`},"body-m":{"font-size":`1rem`,"font-weight":`400`,"line-height":`1.25rem`},"body-m-bold":{"font-size":`1rem`,"font-weight":`600`,"line-height":`1.25rem`},"body-m-medium":{"font-size":`1rem`,"font-weight":`500`,"line-height":`1.25rem`},"body-s":{"font-size":`0.875rem`,"font-weight":`400`,"line-height":`1.125rem`},"body-s-bold":{"font-size":`0.875rem`,"font-weight":`600`,"line-height":`1.125rem`},"body-s-medium":{"font-size":`0.875rem`,"font-weight":`500`,"line-height":`1.125rem`},"body-xs":{"font-size":`0.75rem`,"font-weight":`400`,"line-height":`0.875rem`},"body-xs-bold":{"font-size":`0.75rem`,"font-weight":`600`,"line-height":`0.875rem`},"body-xs-medium":{"font-size":`0.75rem`,"font-weight":`500`,"line-height":`0.875rem`},"body-xxs":{"font-size":`0.625rem`,"font-weight":`400`,"line-height":`0.75rem`},"body-xxs-bold":{"font-size":`0.625rem`,"font-weight":`600`,"line-height":`0.75rem`},"body-xxs-medium":{"font-size":`0.625rem`,"font-weight":`500`,"line-height":`0.75rem`},"text-l":{"font-size":`1.5rem`,"font-weight":`400`,"line-height":`2rem`},"text-l-bold":{"font-size":`1.5rem`,"font-weight":`600`,"line-height":`2rem`},"text-l-medium":{"font-size":`1.5rem`,"font-weight":`500`,"line-height":`2rem`},"text-m":{"font-size":`1.125rem`,"font-weight":`400`,"line-height":`1.625rem`},"text-m-bold":{"font-size":`1.125rem`,"font-weight":`600`,"line-height":`1.625rem`},"text-m-medium":{"font-size":`1.125rem`,"font-weight":`500`,"line-height":`1.625rem`},"text-s":{"font-size":`0.875rem`,"font-weight":`400`,"line-height":`1.25rem`},"text-s-bold":{"font-size":`0.875rem`,"font-weight":`600`,"line-height":`1.25rem`},"text-s-medium":{"font-size":`0.875rem`,"font-weight":`500`,"line-height":`1.25rem`},"text-xs":{"font-size":`0.75rem`,"font-weight":`400`,"line-height":`1rem`},"text-xs-bold":{"font-size":`0.75rem`,"font-weight":`600`,"line-height":`1rem`},"text-xs-medium":{"font-size":`0.75rem`,"font-weight":`500`,"line-height":`1rem`}},w=function(e,t){return{"dspl-l":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"dspl-l-bold":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"dspl-l-medium":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"dspl-m":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"dspl-m-bold":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"dspl-m-medium":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"dspl-s":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"dspl-s-bold":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"dspl-s-medium":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},h1:{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"h1-bold":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"h1-medium":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},h2:{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"h2-bold":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"h2-medium":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},h3:{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"h3-bold":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"h3-medium":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},h4:{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"h4-bold":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"h4-medium":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},h5:{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"h5-bold":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"h5-medium":{"font-family":e,"letter-spacing":`normal`,"font-style":`normal`},"body-l":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-l-bold":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-l-medium":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-m":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-m-bold":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-m-medium":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-s":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-s-bold":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-s-medium":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-xs":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-xs-bold":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-xs-medium":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-xxs":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-xxs-bold":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"body-xxs-medium":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"text-l":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"text-l-bold":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"text-l-medium":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"text-m":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"text-m-bold":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"text-m-medium":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"text-s":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"text-s-bold":{"font-family":t,"letter-spacing":`-0.02emm`,"font-style":`normal`},"text-s-medium":{"font-family":t,"letter-spacing":`-0.02emm`,"font-style":`normal`},"text-xs":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"text-xs-bold":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`},"text-xs-medium":{"font-family":t,"letter-spacing":`-0.02em`,"font-style":`normal`}}},T=`SB Sans Display`,E=`SB Sans Text`,u(x,w(T,E)),u(S,w(T,E)),u(C,w(T,E)),D={displayFontFamily:T,textFontFamily:E,typoS:x,typoM:S,typoL:C,getTypoCommonProps:w},O=d(D)})))()}export{b as i,O as n,y as r,k as t};