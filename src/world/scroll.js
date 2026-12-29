import * as T from './lib/three.module.js';
import { inkStroke, sumiLand } from './sumiLand.js';
// Map district batches into the folio's semantic layers before lighting. All tags
// stay above the water discriminator; these are not screen-colour selections.
export function tagInk(mesh, treeStart, treeEnd, hills) {
  const { geometry: g, material: m } = mesh,
    colors = g.attributes.color.array;
  const tags = new Uint8Array(colors.length / 3);
  for (let i = 0; i < tags.length; i++) {
    const k = 3 * i,
      r = colors[k],
      g = colors[k + 1],
      b = colors[k + 2];
    tags[i] =
      i >= hills
        ? 196
        : i >= treeStart && i < treeEnd
          ? 202
          : b > r * 1.28 && b > g * 0.79
            ? 224
            : r > 0.58 && r > g * 6 && g < 0.085
              ? 230
              : r > g * 1.65 && g < 0.17
                ? 236
                : r > 0.32 && g > 0.16
                  ? 242
                  : 249;
  }
  g.setAttribute('sumiId', new T.BufferAttribute(tags, 1, true));
  const compile = m.onBeforeCompile;
  m.onBeforeCompile = (s) => {
    compile(s);
    s.vertexShader =
      'attribute float sumiId; varying float pigmentId;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n pigmentId=sumiId;',
      );
    s.fragmentShader =
      'varying float pigmentId;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        '#include <opaque_fragment>\n gl_FragColor.a=pigmentId;',
      );
  };
  m.customProgramCacheKey = () => 'jiangnan-sumi';
}
export const inkGLSL = `
uniform sampler2D inkBrush,inkPaper;
${inkStroke}
${sumiLand}
vec3 scroll(vec3 p,float z,bool wet){
 vec3 paper=vec3(.99,.95,.85),sumi=vec3(.193,.14,.108);
 float grain=texture2D(inkPaper,gl_FragCoord.xy/512.).r-.962;
 paper+=grain*.75;
 vec3 ray=normalize(p-eye);
 if(z>218.)return mix(paper,vec3(.779,.875,.846),smoothstep(.015,.28,ray.y));
 vec4 raw=texture2D(image,v);
 float id=floor(raw.a*255.+.5);
 if(id==209.)return raw.rgb+grain*.39;
 float d=length(p.xz),foot=z*px.y*.61;
 if(wet){
   // The water pass carries the independently rendered reflection, not the
   // saturated colour of the summer sea. Interrupt it with elongate ink marks.
   vec2 q=p.xz;
   float reflectedInk=clamp((raw.a-.50)/.23,0.,1.);
   float wake=smoothstep(.007,.21,.50-raw.a);
   float wave=noise(q*vec2(.399,3.38)+vec2(.0,seconds*.063));
   float envelope=smoothstep(.54,.81,noise(q*vec2(.34,.69)));
   float width=clamp(fwidth(wave),.023,.15);
   float gleam=(1.-smoothstep(.014,.014+width,abs(wave-.63)))*envelope;
   float hair=noise(q*vec2(1.02,12.)+seconds*vec2(.013,-.27));
   float cut=smoothstep(.56,.71,hair)*envelope*(1.-smoothstep(.04,.16,foot));
   float open=1.-smoothstep(.33,.72,wave);
   float fresnel=.12+.88*pow(1.-abs(ray.y),3.);
   float load=.108+.024*open+.032*envelope+reflectedInk*(.34+.23*fresnel)*(.42+.58*open)*(1.-smoothstep(13.,26.,d))+.092*cut-.12*gleam;
   load+=.058*(inkStroke(q*vec2(.062,.51),.41)-.45);
   load*=1.-smoothstep(12.,38.,d);
   return mix(mix(vec3(.656,.815,.747),paper,smoothstep(6.,38.,d)),vec3(.079,.235,.223),clamp(load-.35*wake,0.,.87));
 }
 float y=dot(sqrt(max(raw.rgb,vec3(0.))),vec3(.28,.62,.10));
 vec3 n=normalize(cross(dFdx(p),dFdy(p))+vec3(1e-9));
 float wash=noise(p.xz*.41+p.y*vec2(.32,.18));
 float brush=inkStroke(p.xz*.39+p.y*vec2(.29,.21),.64);
 float light=clamp(y*.89+.16*abs(dot(n,normalize(vec3(-7.,11.,5.)))),0.,1.);
 bool hill=id==196.,tree=id==202.,roof=id==224.,timber=id==236.;
 vec3 color;
 if(hill){
   float layer=2.*smoothstep(24.,49.,d);
   color=wetRidge(p*vec3(5.,11.,5.),layer,light,paper)*vec3(.867,.943,.899);
 }else if(tree){
   float mass=.128+.54*(1.-smoothstep(.32,.87,y))+.4*(brush-.31)+.31*(wash-.56);
   float dots=smoothstep(.48,.73,brush+.38*(.55-y));
   color=mix(vec3(.883,.852,.57),vec3(.107,.327,.227),clamp(mass+.22*dots,.075,.94));
   if(wash>.61)color=mix(color,vec3(.889,.505,.419),smoothstep(.61,.87,wash)*.78);
 }else if(roof||id==242.){
   color=rulerWall(p*4.,n,light,wash,roof,paper,sumi);
   if(!roof)color=mix(color,paper,.34);
   else color=mix(color,paper,.025+.14*smoothstep(.31,.69,brush)*light);
 }else{
   float amount=timber?.78-.27*y:clamp(.91-.91*y,.038,.87);
   if(id==255.&&d>7.)amount*=1.-.71*smoothstep(.45,.71,y);
   color=mix(paper,sumi,clamp(amount+.14*(brush-.33)+.09*(wash-.5),.02,.96));
   if(timber)color=mix(color,vec3(.594,.284,.162),.53);
   if(id==230.)color=mix(color,vec3(.618,.153,.087),.72);
   if(id==214.)color=mix(paper,vec3(.76,.529,.253),.24);
 }
 // Broken architectural contour from neighbouring depth and material planes.
 float line=0.,bank=0.;
 for(int j=0;j<8;j++){
   float a=float(j)*.78539816;
   vec2 at=v+vec2(cos(a),sin(a))*px*(tree?1.23:.96);
   float tag=floor(texture2D(image,at).a*255.+.5);
   float delta=depth(at)-z;
   float separate=smoothstep(.004,.032,delta/max(1.,z));
   float change=tag>191.&&tag!=id?.48:0.;
   line=max(line,max(separate,change));
   bank=max(bank,float(tag<191.));
 }
 float dry=smoothstep(.11,.71,brush*.62+wash*.38);
 float strength=line*(hill?.145:tree?.31:.61)*(.55+.45*dry);
 if(!hill)strength=max(strength,bank*.75*(1.-smoothstep(.1,.92,p.y)));
 color=mix(color,vec3(.067,.083,.089),strength);
 if(hill)color=mix(color,paper,.16+.74*(1.-smoothstep(.0,2.26,p.y+.37*(wash-.5))));
 return mix(color,paper,.22*smoothstep(13.,46.,d))+grain*.39;
}
`;
