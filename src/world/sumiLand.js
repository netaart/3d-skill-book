// Ink A v4, ported from the standalone hogwarts-ink-wash render.
export const inkStroke = /* glsl */ `
float inkStroke(vec2 uv, float seed) {
  float coarse = texture2D(inkBrush, uv * .55 + vec2(seed, .31)).r;
  float medium = texture2D(inkBrush, uv * 1.35 + vec2(.73, seed * .7)).r;
  float fine = texture2D(inkBrush, uv * 3.2 + vec2(.19, .53)).r;
  return coarse * .52 + medium * .32 + fine * .16;
}
`;
// Sumi: the wash follows the slope, separate from the dry lines on the paper.
export const sumiLand = /* glsl */ `
vec3 wetRidge(vec3 p,float layer,float lit,vec3 paper){
  vec2 q=vec2(p.x*.064+p.z*.041,p.y*.048);
  float bend=noise(q*.71+layer*2.7);
  float fold=noise(p.xz*.078+vec2(bend*.9,p.y*.019));
  vec2 down=vec2(q.x*2.65+1.19*bend+.38*q.y,q.y*.68);
  float hemp=inkStroke(down*.39,layer*.48);
  float facets=smoothstep(.38,.60,fold+.28*(bend-.5));
  float brush=noise(down*vec2(2.6,1.24)+hemp*.63);
  float drag=(.29*facets+.22*smoothstep(.34,.77,brush)+.38*hemp)*(.64+.36*(1.-lit));
  float dots=noise(p.xz*vec2(.38,.53)+p.y*.53);
  float moss=smoothstep(.65,.84,dots)*smoothstep(.32,.85,fold)*(1.-smoothstep(110.,350.,distance(eye*8.,p)));
  float level=p.y+13.*(bend-.5)+6.*(fold-.5);
  float veil=1.-smoothstep(-7.,36.+layer*14.,level);
  float strip=1.-smoothstep(0.,9.+4.*layer,abs(level-17.-layer*15.-9.*sin(q.x*1.8)));
  float amount=(.135+.18*(1.-lit)+1.08*(drag*.57+.29*moss))*mix(.97,.45,layer*.5);
  amount*=1.-clamp((veil*.91+strip*.52)*1.0,0.,.99);
  vec3 pigment=mix(vec3(.112,.172,.183),vec3(.33,.396,.404),layer*.5);
  return mix(paper,pigment,clamp(amount,.009,.84));
}
vec3 rulerWall(vec3 p,vec3 n,float light,float wash,bool roof,vec3 paper,vec3 sumi){
  float foot=length(fwidth(p));
  float stroke=inkStroke(vec2((p.x+p.z)*.115,p.y*.38)+wash*.35,.21);
  float side=1.-smoothstep(.2,.86,abs(n.y));
  float fade=1.-smoothstep(.065,.37,foot);
  float run=roof?p.y*2.45:p.y*.83;
  float d=abs(fract(run+.5)-.5);
  float cut=1.-smoothstep(.018,.046+min(.31,fwidth(run)),d);
  float dam=1.-smoothstep(2.,7.,p.y+2.2*(wash-.5));
  float pool=smoothstep(.41,.72,stroke*.55+wash*.45);
  float tone=.045+.15*(1.-light)+.13*pool*side;
  if(roof){
    float dry=fade*smoothstep(.48,.76,stroke)*(.34+.66*light);
    tone=.28+1.0*(.52+.12*(1.-light)-dry*.33-.135*cut*fade);
  }else{
    tone+=1.0*side*(.043+.12*cut*fade+.13*dam*pool+.09*pool*(1.-light));
  }
  return mix(paper,sumi,clamp(tone,.018,.98));
}`;
