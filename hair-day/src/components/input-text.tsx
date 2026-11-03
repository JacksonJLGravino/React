import PersonIcon from "../assets/person.svg";

type InputTextProps = {
  value: string;
  onChange: (value: string) => void;
};

export function InputText({ value, onChange }: InputTextProps) {
  return (
    <div
      className={`
        flex h-12 items-center rounded-lg border border-gray-500 px-3 focus-within:border-yellow-dark`}
    >
      <label htmlFor="name" className="mr-2">
        <img src={PersonIcon} alt="" />
      </label>

      <input
        type="text"
        name="name"
        id="name"
        placeholder="Nome do cliente"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full bg-transparent placeholder-gray-400 text-base text-gray-200 outline-none`}
      />
    </div>
  );
}
