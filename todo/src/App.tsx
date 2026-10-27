import Text from "./components/text";
import TrashIcon from "./assets/icons/Trash-Regular.svg?react";
import Icon from "./components/icon";
import Badge from "./components/badge";
import Button from "./components/button";
import ButtonIcon from "./components/button-icon";
import InputText from "./components/input-text";
import InputCheckbox from "./components/input-checkbox";
import Card from "./components/card";
import Container from "./components/container";
import Skeleton from "./components/skeleton";

export default function App() {
  return (
    <Container>
      <div className="grid gap-3">
        <div className="flex flex-col gap-2">
          <Text className="text-pink-base">Olá mundo!</Text>
          <Text variant="body-sm-bold" className="text-green-base">
            Olá mundo!
          </Text>
          <Text variant="body-md-bold">Olá mundo!</Text>
        </div>

        <div className="flex gap-1">
          <Icon svg={TrashIcon} className="fill-green-base" />
        </div>

        <div className="flex gap-1">
          <Badge variant="secondary"> 5 </Badge>
          <Badge>2 de 5</Badge>
          <Badge loading>5</Badge>
        </div>

        <div>
          <Button icon={TrashIcon}>Nova tarefa</Button>
        </div>

        <div>
          <ButtonIcon icon={TrashIcon} />
          <ButtonIcon icon={TrashIcon} variant="secondary" />
          <ButtonIcon icon={TrashIcon} variant="tertiary" />
          <ButtonIcon icon={TrashIcon} variant="tertiary" loading />
        </div>

        <div>
          <InputText />
        </div>

        <div>
          <InputCheckbox />
          <InputCheckbox loading />
        </div>

        <div>
          <Card size="md">Ola mundo</Card>
        </div>

        <div className="space-y-2">
          <Skeleton className="h-6" />
          <Skeleton className="h-6" />
          <Skeleton className="h-6 w-92" />
        </div>
      </div>
    </Container>
  );
}
