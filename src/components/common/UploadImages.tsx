import { ChangeEvent, Fragment, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Box, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CancelIcon from "@mui/icons-material/Cancel";

type UploadImagesProps = {
  max?: number;
  values: (File | string)[];
  onChange: (value: (File | string)[]) => void;
  isSetDefault?: boolean;
  indexDefault?: number;
  onSetDefault?: (value: number) => void;
  isView?: boolean;
  multiple?: boolean;
};

const UploadImages = ({
  values = [],
  onChange,
  max = 999,
  isSetDefault = false,
  onSetDefault,
  indexDefault,
  isView,
  multiple = true,
}: UploadImagesProps) => {
  const [imagesList, setImagesList] = useState<(File | string)[]>(values);

  const handleChangeFile = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      if ([...imagesList, ...Array.from(event.target.files)].length > max) {
        toast.error(`Chỉ được tối đa ${max} hình ảnh`);

        return;
      }

      if (event.target.files.length <= 1) {
        const newFile = event.target.files[0];
        const updatedList = [...imagesList, newFile];
        setImagesList(updatedList);
        onChange(updatedList);
      } else {
        const updatedList = [];

        for (const newFile of Array.from(event.target.files)) {
          updatedList.push(newFile);
        }
        setImagesList(updatedList);
        onChange(updatedList);
      }
    }

    event.target.value = "";
  };

  const handleSetDefault = (index: number) => {
    typeof onSetDefault === "function" && onSetDefault(index);
  };

  useEffect(() => {
    if (JSON.stringify(values) !== JSON.stringify(imagesList)) {
      setImagesList(values);
    }

    if (values.length === 0) {
      setImagesList([]);
    }
  }, [values]);

  const handleRemoveImage = (index: number) => {
    const updatedList = imagesList.filter((_, ind) => ind !== index);
    setImagesList(updatedList);
    onChange(updatedList);
  };

  return (
    <Fragment>
      <Box
        className="upload-images data--flex"
        sx={{ overflowX: "auto", overflow: "auto", overflowY: "hidden", paddingTop: "10px" }}
      >
        {imagesList.map((file, index: number) => (
          <div key={index} className="upload-images__item-preview position-relative mr-5">
            <img
              src={typeof file === "string" ? file : URL.createObjectURL(file as any)}
              alt={`image-${index}`}
              className="image-preview"
              style={{
                height: "80px !important",
                width: "80px !important",
                borderRadius: "4px",
                zIndex: 1,
                objectFit: "cover",
              }}
            />
            {!isView && (
              <CancelIcon
                sx={{ top: "-10px", right: "-10px", zIndex: "99" }}
                onClick={() => {
                  handleRemoveImage(index);
                }}
                className="pointer position-absolute"
              />
            )}
            {isSetDefault && (
              <div
                className={`${index === indexDefault ? "bg-success-subtle" : ""}
            d-flex align-items-center justify-content-center nx-border--lg mt-2 cursor-pointer px-1`}
              >
                <p
                  onClick={() => {
                    handleSetDefault(index);
                  }}
                  className={`mb-0 ${index === indexDefault ? "text-success" : ""}`}
                >
                  Mặc định
                </p>
                {index === indexDefault && <i className="ml-1 ri-checkbox-circle-fill text-success"></i>}
              </div>
            )}
          </div>
        ))}

        {max > imagesList.length && !isView && (
          <Button
            variant="outlined"
            sx={{ position: "relative", width: "80px", height: "80px", minWidth: "80px", cursor: "pointer" }}
          >
            <AddIcon />
            <input
              multiple={multiple}
              // style={{ width: "80px", height: "80px", position: "absolute", top: 0, left: 0, opacity: 0 }}
              style={{
                width: "80px",
                height: "80px",
                position: "absolute",
                top: 0,
                left: 0,
                opacity: 0,
                cursor: "pointer",
              }}
              id="lead-image-input"
              type="file"
              accept="image/png, image/gif, image/jpeg"
              onChange={handleChangeFile}
            />
          </Button>
        )}
      </Box>
    </Fragment>
  );
};

export default UploadImages;
