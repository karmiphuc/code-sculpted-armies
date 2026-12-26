  // ===== Eras: what touches the ground darkens it =====
  // The shade between things that meet (illuminate, 04-models.js) looks 10 pixels far at most. For the high camera of the game that is enough; near, 10 pixels
  // are a centimetre or two, and boots, knees and bricks seem to float although they stand. Here it reaches as far as the thing is near: up to 30 cm on the ground.
  // Two rounds: a narrow dark line where sole and earth meet, and a wide soft one under knees, bodies, wheels and walls.
  {
    const render = yf.prototype.render; yf.prototype.render = function (o) {
      const m = this.screen.material; if (!m.rfNear) {
        m.rfNear = true; const a = "float r=clamp(.17/worldPixel,1.8,10.);", b = "return base*(1.-vec3(.86,.84,.79)*min(.61,cavity*.147)+bounce*.061);", s = m.fragmentShader; if (s.split(a).length !== 2 || s.split(b).length !== 2) throw Error("rfNear: the screen shader has changed");
        m.uniforms.rfNearNow = rfNearNow; m.fragmentShader = "uniform float rfNearNow;\n" + s.replace(b, `
    float near_=rfNearNow*smoothstep(.0095,.0055,worldPixel);
    if(near_>0.){
      // (the lie of the surface over some pixels: earth is strewn on in single dots, their edges are no steps)
      vec2 st=vec2(max(3.,round(.012/worldPixel)),0.);vec4 e4=vec4(elevation(st,d),-elevation(-st,d),elevation(st.yx,d),-elevation(-st.yx,d)),e8=abs(vec4(elevation(2.*st,d),-elevation(-2.*st,d),elevation(2.*st.yx,d),-elevation(-2.*st.yx,d))-2.*e4);
      vec3 flat_n=normalize(vec3(-(e8.x<e8.y?e4.x:e4.y),-(e8.z<e8.w?e4.z:e4.w),worldPixel*st.x)); // of both sides the one that goes on straight: that lies on the same thing
      float turn=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),wide=0.,line=0.;
      for(int i=0;i<18;i++){
        float k=(float(i)+.5)/18.,a=turn+float(i)*2.39996;vec2 w=vec2(cos(a),sin(a));
        vec3 q=vec3(0.);
        {vec2 of=round(w*sqrt(k)*min(.20/worldPixel,150.));q=vec3(of*worldPixel,elevation(of,d));float l=dot(q,q);wide+=max(0.,dot(flat_n,q)-.021)*inversesqrt(l+.0004)*(1.-smoothstep(.004,.075,l));}
        {vec2 of=round(w*sqrt(k)*clamp(.045/worldPixel,2.,40.));q=vec3(of*worldPixel,elevation(of,d));float l=dot(q,q);line+=max(0.,dot(flat_n,q)-.016)*inversesqrt(l+.00004)*(1.-smoothstep(.0004,.0052,l));}
      }
      float dark=1.-(1.-min(.72,wide*.26))*(1.-min(.62,line*.24));
      cavity=mix(cavity,max(cavity,dark/.147),near_);
      return base*(1.-vec3(.90,.88,.84)*min(mix(.61,.86,near_),cavity*.147)+bounce*.061*(1.-near_));
    }
    ${b}`); m.needsUpdate = true;
      }
      return render.call(this, o);
    };
  }
