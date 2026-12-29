// The centre and projected scale belong to the same physical tower bay on both sets.
export const plumPass = `
uniform sampler2D beforePlum;
uniform vec4 plumFrame;
uniform vec2 plumTime;
// The hands and the twig on the window overlap at the hub. Reveal the
// real painting along that path; do not superimpose a second branch.
float traceLine(vec2 p,vec2 a,vec2 b){
 vec2 d=b-a;
 return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));
}
vec3 plumCross(vec3 after){
 float t=plumTime.y>0.?plumTime.x:1.-plumTime.x;
 bool walk=abs(plumTime.y)>1.5;
 vec2 q=(v-plumFrame.xy)*plumFrame.zw;
 vec3 before=texture2D(beforePlum,v).rgb;
 vec3 clockColor=plumTime.y>0.?before:after;
 vec3 silk=plumTime.y>0.?after:before;
 float brush=inkStroke(q*vec2(.47,1.2),.23);
 float wash=.6*noise(q*3.7)+.26*noise(q*12.)+.14*brush;
 float grain=texture2D(inkPaper,gl_FragCoord.xy/512.).r-.962;
 float r=length(q);
 float mark=min(traceLine(q,vec2(-.28,-.31),vec2(-.04,-.018)),traceLine(q,vec2(-.04,-.018),vec2(.465,.055)));
 float stroke=walk?0.:(1.-smoothstep(.015,.128,mark))*(1.-smoothstep(.33,.58,r));
 // Each part of the frame gets its own arrival time and fade interval.
 // No dependence on the far diagonal: widescreen edges never get a faster wipe.
 float limit=length(max(plumFrame.xy,1.-plumFrame.xy)*plumFrame.zw);
 float outer=smoothstep(.55,1.42,r);
 float delay=mix(.125+.39*min(r,1.),.596+.132*r/max(limit,.01),outer);
 delay+=.145*(wash-.5)-.116*stroke;
 float duration=mix(.119,.272,outer);
 float start=max(.0,delay-duration),finish=min(1.,delay+duration);
 float spread=smoothstep(start,finish,t);
 float haloBand=4.*spread*(1.-spread);
 float ink=clamp(spread+.11*haloBand*(brush-.46),0.,1.);
 vec3 paper=vec3(.974,.938,.859)+grain;
 vec3 rgb=mix(clockColor,silk,ink);
 // A thin, feathered paper fringe softens the change of architecture.
 rgb=mix(rgb,paper,haloBand*(.32+.19*brush)*(1.-.78*outer));
 rgb+=vec3(.145,.084,.021)*stroke*haloBand;
 return rgb;
}`;
