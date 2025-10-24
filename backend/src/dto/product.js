import { IsNumber, IsString } from "class-validator";

export class CreateProductDTO {
  @IsNumber()
  id;

  @IsString()
  name;

  @IsNumber()
  price;

  @IsNumber()
  stock;
}
