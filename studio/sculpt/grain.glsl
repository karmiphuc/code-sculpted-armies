        // At portrait scale the field tiles would read as huge individual
        // rings and hides. Retile only where the screen can resolve the weave.
        float studioScale=studioInk>.5?1.-smoothstep(.091,.29,knPix):0.;
        if(studioScale>.001) {
          if(kM==3) kQ*=mix(1.,1.88,studioScale);
          else if(kM==2) kQ*=mix(1.,1.72,studioScale);
          else if(kM<2 || kM==11) kQ*=mix(1.,1.36,studioScale);
          else if(kM==8 || kM==20){
            vec2 wave=texture(knSquares,vec3(vKn.xy*.073,15.)).xy-.5;
            kQ=kQ*mix(vec2(1.),kM==8?vec2(2.65,1.59):vec2(5.44,2.23),studioScale)
              +wave*.124*studioScale;
          }
        }
