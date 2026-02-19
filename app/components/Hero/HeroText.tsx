import Style from "./HeroText.module.scss";
import Button from "../Button3D";

export default function HeroText() {
    return(
        <div className={Style.textGroup}>
            <h1 className={Style.heroTitle}>Hey, I'm Maycon!</h1>
            <h1 className={Style.heroTitle2} aria-hidden="true">Hey, I'm Maycon!</h1>
            <h1 className={Style.heroTitle3} aria-hidden="true">Hey, I'm Maycon!</h1>
            <h3 className={Style.heroSubtitle}>Software Engineer</h3>
            <h3 className={Style.heroSubtitle2} aria-hidden="true">Software Engineer</h3>
            <h3 className={Style.heroSubtitle3} aria-hidden="true">Software Engineer</h3>
            <Button>View my work</Button>
        </div>
    )
}
