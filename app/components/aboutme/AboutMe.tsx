import Style from "./AboutMe.module.scss";

export default function AboutMe() {
    return (
        <div className={Style.aboutContainer}>
            <div className="container">
                <h2>About Me</h2>
                <p>
                    I'm a passionate software engineer with a love for creating innovative solutions. With experience in various programming languages and frameworks, I enjoy tackling complex problems and building applications that make a difference. When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying outdoor activities.
                </p>
            </div>
        </div>
    )
}