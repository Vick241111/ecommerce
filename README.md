An online marketplace   API where sellers can list products and Buyers can browse, order and buy products


Problem Statement

Small sellers in Aba struggle to sell their products online.
They depend only on WhatsApp status and Instagram DMs to find buyers.

This causes many problems:
1. Buyers cannot see all products in one place
2. No record of who ordered what
3. Sellers forget orders or mix up buyers
4. Buyers don't trust sellers they have never met, so they fear being scammed
5. There is no proper system to manage products, buyers, and orders

Because of this, many good sellers loose customers and many buyers find it hard to buy from local sellers.

This project solves this by building a Marketplace API where sellers can list products and buyers can browse and order them in one place.

 General Objective

To develop a Marketplace API that connects local sellers and buyers, allowing sellers to list products and buyers to place orders easily.

#Specific Objectives

1. To design and implement Seller Authentication — so sellers can register and login to manage their own products.
2. To design and implement Buyer Authentication — so buyers can register and login to place orders.
3. To develop Product Management — so sellers can add, view, and manage their products.
4. To develop Order Management — so buyers can place orders using `productId` and `quantity`, and sellers can view orders for their products.
5. To implement data validation using Zod — to ensure all data sent to the API is correct and complete.
6. To store all data securely in MongoDB Atlas — so products, users, and orders are not lost.
7. To test all endpoints using Postman — to ensure the API works correctly before building a frontend.



It is built with Node.js, Express, MongoDB Atlas and Zod

Features; **Seller Authentication; Register and login as seller
**Buyer Authentication; Register and login as buyer
** Products; view products
** Orders; buyers can place orders 
** Validation; request validation from zod
** Database; MongoDb Atlas

steps; * clone your project
       2 install all dependencies,
       3 create an env file,
       4 run the server with npm run dev
       5 Work on postman