import Image from "next/image";
import { ArrowLeft, ArrowRight, Command, LockKeyhole, PanelLeft, Plus, RotateCw } from "lucide-react";
import { profile } from "../content/site";

export default function AsideArt() {
  return <a className="aside-art" href={profile.aside} target="_blank" rel="noreferrer"
    aria-label="Explore the Aside browser" data-parallax="">
    <div className="glass" aria-hidden="true">
      <div className="browser-bar">
        <span className="traffic"><i/><i/><i/></span>
        <PanelLeft/><ArrowLeft/><ArrowRight/>
        <span className="address"><LockKeyhole/>aside.com<RotateCw/></span>
        <Plus/>
      </div>
      <div className="sky-window">
        <i className="cloud-wisp"/>
        <i className="spark s1"/><i className="spark s2"/><i className="spark s3"/>
      </div>
      <div className="aside-icon">
        <Image src="/ventures/aside.webp" width={256} height={256} alt="" unoptimized/>
      </div>
      <span className="pointer">
        <Image src="/ventures/aside-cursor.svg" width={213} height={221} alt=""/>
        <b>Sai</b>
      </span>
      <div className="keycaps"><span><Command/></span><span>K</span></div>
    </div>
  </a>;
}
