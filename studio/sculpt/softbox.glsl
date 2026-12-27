// On a portrait the shadow camera is orthographic and the subject is
// measured in cm. Use depth comparisons at increasing distances towards
// the key to distinguish a nearby lid from a chin well above the throat.
#if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
float studioWindow(sampler2DShadow sheet,vec2 size,float intensity,float bias,float density,vec4 projected){
  if(density<8.) return getShadow(sheet,size,intensity,bias,density,projected);
  vec3 q=projected.xyz/projected.w;
  if(q.z>=1. || any(lessThan(q.xy,vec2(.0))) || any(greaterThan(q.xy,vec2(1.)))) return 1.;
  q.z+=bias;
  float orientation=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
  vec2 perCm=vec2(density)/size;
  float close=0.,middle=0.,farther=0.;
  // The slab is 10 to 640 cm from the key. Occlusion further up the
  // ray spreads over more of the receiving surface.
  for(int j=0;j<11;j++){
    vec2 stepUV=vogelDiskSample(j,11,orientation)*perCm;
    close+=1.-texture(sheet,vec3(q.xy+.247*stepUV,q.z-.4/630.));
    middle+=1.-texture(sheet,vec3(q.xy+.818*stepUV,q.z-1.54/630.));
    farther+=1.-texture(sheet,vec3(q.xy+2.401*stepUV,q.z-4.63/630.));
  }
  float spread=.119+.033*close+.109*middle+.218*farther;
  float light=0.;
  for(int j=0;j<52;j++){
    vec2 delta=vogelDiskSample(j,52,orientation);
    float distance=spread*dot(delta,delta);
    light+=texture(sheet,vec3(q.xy+spread*delta*perCm,q.z-.337*distance/630.));
  }
  return mix(1.,light/52.,intensity);
}
#define getShadow studioWindow
#endif
