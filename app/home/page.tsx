"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";
import Image from 'next/image'
// import Image from "next/image";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  created_at: string;
}

export default function Home() {
  // BOILERPLATE CODE, DO NOT TOUCH
  // -------------------------------
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [car, setCar] = useState<Record<string, number>>({});

  const addtoCar = (product : Product) => {
    setCar(prev => {
      const newCar = {...prev};
      newCar[product.name] = (prev[product.name] || 0 ) + 1
      return newCar
    })

  };

  const removetoCar  = (product : Product) => {
    setCar(prev => {
      const newCar = {...prev};
      if (product.name in newCar) {
        if (newCar[product.name] > 1) {
          newCar[product.name] = prev[product.name] - 1
        } else{
          delete newCar[product.name];
        }
      }
      return newCar
    })}

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        const result = await response.json();
        
        if (result.success) {
          setProducts(result.data);
        }
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ADD YOUR CODE HERE
  // +++++++++++++++++++++++++++++++




  // +++++++++++++++++++++++++++++++
  if (loading) {
    return (
      <div className={styles.page}>
        <h1>Loading products...</h1>
      </div>
    );
  }

  // BEGINS UI CODE, EXTEND AS NEEDED
  // +++++++++++++++++++++++++++++++
  return (
    <div className={styles.page}>
      <h1>Products</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '12px', fontWeight: 'bold' }}>
                {product.name}
              </td>
           <td style={{ padding: '12px', fontWeight: 'bold' }}>
                {new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(product.price)}
              </td>
          <td style={{ padding: '12px', fontWeight: 'bold' }}>
                <Image
                    src={product.image}
                    width={150}
                    height={150}
                    alt={product.name}
                  />
            </td>
            <span> {car[product.name]} </span>
            <button onClick={() => addtoCar(product)}>+</button>
            <button onClick={() => removetoCar(product)}>-</button>
            </tr>
            
            
          ))}
        </tbody>
      </table>
    </div>
  );
  // +++++++++++++++++++++++++++++++
}
