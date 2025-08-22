import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import { FC, useEffect, useState } from "react";
import "./editor.css";

type Props = {
  value: string;
  onChange: (value: string) => void;
  hideImageUploadPlugin?: boolean;
};
export const NxEditor: FC<Props> = ({ value, onChange, hideImageUploadPlugin = false }) => {
  const [modelValue, setModelValue] = useState(value);

  const handleBlur = () => {
    console.log(`event: EventInfo, editor: ClassicEditor`, modelValue);
    onChange(modelValue);
  };

  useEffect(() => {
    setModelValue(value);
  }, [value]);

  return (
    <CKEditor
      editor={ClassicEditor as any}
      data={modelValue}
      onChange={(_, editor) => {
        const data = editor.getData();
        setModelValue(data);
      }}
      onBlur={handleBlur}
      config={{
        ckfinder: {
          uploadUrl: "",
        },
        image: {
          toolbar: ["imageTextAlternative", "imageStyle:full", "imageStyle:side"],
        },
        removePlugins: hideImageUploadPlugin ? ["ImageToolbar", "ImageUpload", "EasyImage"] : [""],
        licenseKey: "",
        ui: {
          poweredBy: {
            forceVisible: false,
            label: "Victory moment with",
            position: "inside",
          },
        },
      }}
    />
  );
};
