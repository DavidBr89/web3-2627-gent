import { useForm } from "react-hook-form";
import FormInput from "../../shared/components/FormInput";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createEventSchema,
  type CreateEventInputType,
  type CreateEventType,
} from "../events/schemas/createEvent";

const CreateEventsPage = () => {
  const {
    formState: { errors },
    register,
    handleSubmit,
  } = useForm<CreateEventInputType, unknown, CreateEventType>({
    defaultValues: {
      title: "",
      capacity: "",
      location: "gent",
      languages: [],
      facilities: [],
    },
    resolver: zodResolver(createEventSchema),
    mode: "onBlur",
  });

  const onSubmit = (data: CreateEventType) => {
    console.log(data);
    // Data gebruiken om bijvoorbeeld hier een POST request te doen naar uw backen
  };

  return (
    <div className="p-4">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <FormInput
          error={errors.title?.message}
          label="Titel"
          id="title"
          {...register("title")}
        />
        <FormInput
          error={errors.capacity?.message}
          label="Capaciteit"
          id="capacity"
          type="number"
          {...register("capacity")}
        />

        <div>
          <label htmlFor="location">Selecteer een locatie</label>
          <select
            id="location"
            className="border rounded-lg px-4 py-2 block w-full"
            {...register("location")}>
            <option value="gent">Gent</option>
            <option value="brussel">Brussel</option>
          </select>
          {errors.location !== undefined && (
            <p className="text-red-600 text-sm font-thin">
              {errors.location.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="languages">Selecteer taal</label>
          <select
            multiple
            id="languages"
            className="border rounded-lg px-4 py-2 block w-full"
            {...register("languages")}>
            <option value="nl">Nederlands</option>
            <option value="fr">Frans</option>
            <option value="en">Engels</option>
          </select>
          {errors.languages !== undefined && (
            <p className="text-red-600 text-sm font-thin">
              {errors.languages.message}
            </p>
          )}
        </div>

        <div>
          <fieldset>
            <legend>Voorzieningen</legend>
            <label htmlFor="" className="block">
              <input
                type="checkbox"
                id="facility"
                value="parking"
                {...register("facilities")}
              />
              Parking
            </label>
            <label htmlFor="" className="block">
              <input
                type="checkbox"
                id="facility"
                value="wifi"
                {...register("facilities")}
              />
              Wifi
            </label>
            <label htmlFor="" className="block">
              <input
                value="catering"
                type="checkbox"
                id="catering"
                {...register("facilities")}
              />
              Catering
            </label>
          </fieldset>
          {errors.facilities !== undefined && (
            <p className="text-red-600 text-sm font-thin">
              {errors.facilities.message}
            </p>
          )}
        </div>

        <button
          className="bg-amber-700 px-4 py-2 rounded-lg text-white"
          type="submit">
          Maak nieuw event aan
        </button>
      </form>
    </div>
  );
};

export default CreateEventsPage;
