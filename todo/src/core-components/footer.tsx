import { NavLink } from "react-router";
import Text from "../components/text";

export default function Footer() {
  return (
    <footer className="mt-5 md:mt-10">
      <nav className="flex gap-4 items-center justify-center">
        <NavLink to="/">
          <Text variant="body-sm-bold">Tarefas</Text>
        </NavLink>

        <NavLink to="/components">
          <Text variant="body-sm-bold">Componentes</Text>
        </NavLink>
      </nav>
    </footer>
  );
}
