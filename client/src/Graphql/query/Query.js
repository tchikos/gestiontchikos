import {
     gql
  } from "@apollo/client";

export const GetAll_Produits = gql`
query Query {
  getProducts {
    id
    reference
    name
    quantity
    unitPrice
    discountPercent
    description
  }
}
`;