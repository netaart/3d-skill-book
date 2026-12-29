// One smooth exposure hump, evaluated after scenery and weather are composited.
export const boltGLSL = `
uniform float boltTime101;
vec3 cloudFlash118(vec3 rgb){
 if(boltTime101<0.)return rgb;
 float age=mod(boltTime101,10.8)-3.45;
 float exposure=smoothstep(-.19,.035,age)*(1.-smoothstep(.035,.85,age));
 return mix(rgb,vec3(.72,.841,1.),.29*exposure);
}
`;
let audio, buffer, playing;
export function armThunder() {
  try {
    audio ??= new AudioContext();
    audio.resume();
    if (buffer) return;
    buffer = audio.createBuffer(1, Math.floor(audio.sampleRate * 3.8), audio.sampleRate);
    const samples = buffer.getChannelData(0);
    let bass = 0;
    for (let i = 0; i < samples.length; i++) {
      const t = i / audio.sampleRate,
        n = Math.random() * 2 - 1;
      bass = 0.984 * bass + 0.016 * n;
      samples[i] =
        (bass * 0.91 + n * 0.036 * Math.exp(-t * 8)) *
        Math.min(1, t * 75) *
        Math.exp(-t * 1.09) *
        (0.73 + 0.22 * Math.sin(t * 11));
    }
  } catch {}
}
export function stopThunder() {
  playing?.stop();
  playing = null;
}
export function rumble() {
  if (!buffer || audio.state !== 'running') return;
  stopThunder();
  playing = audio.createBufferSource();
  playing.buffer = buffer;
  playing.connect(audio.destination);
  playing.start();
}
