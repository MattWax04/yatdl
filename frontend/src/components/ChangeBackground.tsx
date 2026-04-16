import React, { useState, useEffect } from "react";
import {
  Button,
  MenuList,
  MenuListItem,
} from 'react95';

const backgrounds = [
  { label: "Clouds", type: "image", value: "/images/Clouds.png" },
  { label: "Gray", type: "color", value: "gray" },
  { label: "White", type: "color", value: "white" },
  { label: "Light Blue", type: "color", value: "lightblue" },
  { label: "Light Green", type: "color", value: "lightgreen" },
  { label: "Pink", type: "color", value: "pink" },
  { label: "Beach", type: "image", value: "/images/Beach.png" },
  { label: "Mountains", type: "image", value: "/images/Mountain.png" },
  { label: "City", type: "image", value: "/images/City.png" },
];

function ChangeBackground() {
  const [background, setbackground] = useState(backgrounds[0]);
  const [open, setOpen] = useState(false);
  
  const changeBackground = (bgOption: any) => {
    setbackground(bgOption);
    setOpen(false);

    if (bgOption.type === "color") {
      document.body.style.backgroundColor = bgOption.value;
      document.body.style.backgroundImage = "none";
    } else {
      document.body.style.backgroundImage = `url(${bgOption.value})`;
      document.body.style.backgroundColor = "transparent";
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundRepeat = "no-repeat";
    }
  };

  useEffect(() => {
    changeBackground(backgrounds[0]);
  }, [])

  return (
    <div className="bg-color-control" style={{ position: 'relative', display: 'inline-block' }}>
      
      <Button onClick={() => setOpen(o => !o)}> Background {background.label}</Button>

        {open && (
          <MenuList
            style={{ position: 'absolute', left: 0, top: '100%' }}
            onClick={() => setOpen(false)}
          >
          {backgrounds.map(bgOption => (
            <MenuListItem key={bgOption.label} onClick={() => changeBackground(bgOption)}>
              {bgOption.label}
            </MenuListItem>
          ))}

          </MenuList>
        )}

    </div>
  );
}

export default ChangeBackground