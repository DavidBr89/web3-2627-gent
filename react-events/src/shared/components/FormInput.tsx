import { type InputHTMLAttributes } from "react";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error: string | undefined;
}

const FormInput = (props: FormInputProps) => {
  return (
    <div>
      <label htmlFor={props.id}>{props.label}</label>
      <input className="border rounded-lg px-4 py-2 block w-full" {...props} />
      {props.error !== undefined && (
        <p className="text-red-600 text-sm font-thin">{props.error}</p>
      )}
    </div>
  );
};

export default FormInput;
