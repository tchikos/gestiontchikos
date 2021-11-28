import {  
    gql,
    useMutation
  } from "@apollo/client";
  

export const ADD_PRODUIT = gql`
mutation createProduct ($reference:String! $name:String! $description:String! $quantity:Int! $unitPrice:Float! $discountPercent:Float,) {
  createProduct (
    product :{
        reference: $reference
        name: $name
        description :$description
        quantity : $quantity
        unitPrice : $unitPrice
        discountPercent: $discountPercent
    }
  ) {
    id
    reference
    name
    description
    quantity
    unitPrice
    discountPercent        
  }
}
`;