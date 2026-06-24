import catModel from "../models/cat.model";

//create cat service

export const createCatService = async (payload: object) => {
  return await catModel.create(payload);
};

export const getAllService = async () => {
  return await catModel.find();
};

export const getSingleCatService = async (id: string) => {
  return await catModel.findById(id);
};

// export const searchCatService = async (qurey: string) => {
//   return await catModel.find({
//     $or: [
//       {
//         $name: {
//           $regex: qurey,
//           $option: "i",
//         },

//         $breed: {
//           $regex: qurey,
//           $option: "i",
//         },
//       },
//     ],
//   });
// };


export const searchCatService = async (query: string) => {
  return await catModel.find({
    $or: [
      {
        name: {
          $regex: query,
          $options: "i",
        },
      },
      {
        breed: {
          $regex: query,
          $options: "i",
        },
      },
    ],
  });
};




export const recommendedService = async (
  kidFriendly: boolean,
  apartmentFriendly: boolean,
) => {
  return catModel.find({
    kidFriendly,
    apartmentFriendly,
  });
};
