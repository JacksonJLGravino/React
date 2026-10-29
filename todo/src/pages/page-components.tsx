import Badge from "../components/badge";
import Text from "../components/text";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import Container from "../components/container";
import Icon from "../components/icon";
import InputCheckbox from "../components/input-checkbox";
import InputText from "../components/input-text";
import Skeleton from "../components/skeleton";
import TrashIcon from "../assets/icons/Trash-Regular.svg?react";
import CheckIcon from "../assets/icons/Check-Regular.svg?react";
import PlusIcon from "../assets/icons/Plus-Regular.svg?react";
import SpinnerIcon from "../assets/icons/spinner.svg?react";
import PencilIcon from "../assets/icons/PencilSimple-Regular.svg?react";
import XIcon from "../assets/icons/X-Regular.svg?react";

export default function PageComponents() {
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
          <Button icon={TrashIcon} handle>
            Criando...
          </Button>
        </div>

        <div>
          <ButtonIcon icon={TrashIcon} />
          <ButtonIcon icon={CheckIcon} variant="secondary" />
          <ButtonIcon icon={TrashIcon} variant="tertiary" />
          <ButtonIcon icon={TrashIcon} variant="tertiary" loading />
          <ButtonIcon icon={TrashIcon} handle />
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
