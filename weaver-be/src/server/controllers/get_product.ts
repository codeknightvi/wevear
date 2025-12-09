// import { Product } from "@/types/product";
import { Request, Response } from "express";

const getProducts = async (_req: Request, res: Response) => {
  //   let responseData: Product = {};
  // console.log("user req detail to get coaches", req._user);
  try {
    // responseData.success = true;
    // responseData.data = response.rows.map((i) => ({
    //   userId: i.user_id,
    //   username: i.username,
    //   firstname: i.first_name,
    //   lastname: i.last_name,
    //   role: i.role,
    //   session: i.session,
    //   detail: i.detail,
    //   phonenumber: i.phone_number,
    //   userImage: `http://localhost:5000/images/${i.user_image}`,
    //   rating: i.rating,
    //   ratingCount: i.done_count,
    //   averageRating: parseInt(i.average_rating),
    // }));
    // res.status(200).json(responseData); //success
  } catch (error) {
    // responseData.success = false;
    // responseData.message = "fetchingerr";
    console.log("error", error);
    // res.status(400).json(responseData); //success
  } finally {
  }
  //   return res.end();
};

export default getProducts;
