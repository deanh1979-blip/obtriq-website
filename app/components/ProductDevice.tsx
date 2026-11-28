import Image from "next/image";
export default function ProductDevice({caption=true}:{caption?:boolean}){
  return <figure className="device-figure">
    <div className="laptop-model" aria-label="Obtriq desktop software shown inside a laptop presentation">
      <div className="laptop-lid"><div className="laptop-camera"/><div className="laptop-screen">
        <div className="device-appbar"><span className="device-appbrand">OBTRIQ</span><span>Intelligence / research workspace</span><span aria-hidden="true">− &nbsp; □</span></div>
        <div className="device-native"><Image src="/product/intelligence-native.jpg" width={1425} height={990} sizes="(max-width:700px) 95vw, (max-width:1100px) 55vw, 720px" priority alt="Actual Obtriq Intelligence interface with clearly labelled fictional SYNTH-A research, illustrative IQ score and research context."/></div>
      </div></div><div className="laptop-base"><span/></div><div className="laptop-shadow"/>
    </div>
    {caption&&<figcaption>Actual Obtriq interface · fictional companies and synthetic figures. Not live research or validated performance.</figcaption>}
  </figure>
}
