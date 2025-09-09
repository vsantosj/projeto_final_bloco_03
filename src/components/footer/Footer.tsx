import {
  GithubLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react";

function Footer() {
  const data = new Date().getFullYear();

  return (
    <>
      <footer className="flex justify-center bg-red-600 text-white">
        <div className="container flex flex-col items-center py-4">
          <p className="text-xl font-bold">
            Farmácia da Vivi | Copyright: {data}
          </p>

          <p className="text-lg">Acesse nossas redes sociais</p>

          <ul className="flex gap-2">
            <li>
              <a href="https://www.linkedin.com/in/vsantosj" target="_blank">
                <LinkedinLogoIcon size={48} weight="bold" />
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/vivi_santos_dev"
                target="_blank"
              >
                <InstagramLogoIcon size={48} weight="bold" />
              </a>
            </li>
            <li>
              <a href="https://github.com/vsantosj" target="_blank">
                <GithubLogoIcon size={48} weight="bold" />
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default Footer;
