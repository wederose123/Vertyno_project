import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase-config";

/**
 * Ajoute une ligne au panier Firestore pour l'utilisateur courant (uid obligatoire).
 */
export async function addProductToPanier(product, userId) {
  if (!userId) {
    throw new Error("Connexion requise pour ajouter au panier.");
  }
  return addDoc(collection(db, "panier"), {
    userId,
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    price: product.price,
    image: product.image,
    stripePriceId: product.stripePriceId,
    quantity: 1,
    selected: true,
    createdAt: serverTimestamp(),
  });
}
