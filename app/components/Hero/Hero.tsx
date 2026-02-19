import HeroText from "./HeroText";
import Img from "./Img";
import Style from "./Hero.module.scss";

export default function Hero() {
    return (
        <div className={`${Style.heroContainer} container`}>
            <div className={Style.textWrapper}>
                <HeroText />
            </div>
            <div className={Style.imageWrapper}>
                <Img />
            </div>
            
        </div>
    )
}

