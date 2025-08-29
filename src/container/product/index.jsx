import { useLocation, useNavigate } from "react-router-dom";
import {
  Images,
  Img,
  MainDiv,
  Product,
  SizeItem,
  Sizes,
  TxtItem,
} from "./styled";
import { useState } from "react";

export const ProductPage = () => {
  const location = useLocation();
  const nav = useNavigate();
  const [index, setIndex] = useState("main");
  const loc = location?.state;

  console.log(location?.state);
  return (
    <>
      <MainDiv>
        <Product>
          <Img src={index == "main" ? loc?.src : loc?.info?.imgArr[index]} />
          <div className="info">
            <div className="name">
              <div className="first">
                <h2>Գինը ։ {loc?.price} դրամ</h2>
                <div className="firma">
                  <img src={loc?.firmaImg} />
                  <span>{loc?.firma}</span>
                </div>
              </div>
              <p>{loc?.name}</p>
            </div>
            <hr />
            <div className="size">
              <p>Չափսեր</p>
              <Sizes>
                {loc?.info?.sizeArr?.map((e, i) => (
                  <SizeItem key={e + i}>{e}</SizeItem>
                ))}
              </Sizes>
            </div>

            <Images>
              {loc?.info?.imgArr.map((e, i) => (
                <img key={i} src={e} onClick={() => setIndex(i)} />
              ))}
            </Images>
            <p className="txt">{loc?.txt}</p>
          </div>
        </Product>
      </MainDiv>
    </>
  );
};
