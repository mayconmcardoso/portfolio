import Style  from "./Header.module.scss";
export default function Header() {
  return (
    <header>
      <div className={`${Style.menu} container`}>
        <img src="/logo.png" alt="Logo" className="logo" width={200} height={50} />
        <div className={Style.links}>
          <ul>
            <li><a href="">HOME</a></li>
            <li><a href="">ABOUT ME</a></li>
            <li><a href="">PROJECTS</a></li>
            <li><a href="">CONTACT</a></li>
          </ul>
        </div>
      </div>
    </header>
  );
}