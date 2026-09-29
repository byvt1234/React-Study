import React, { useEffect, useState } from "react"

export default function useProduct({ salesOnly }) {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState()
    const [products, setProducts] = useState([])
    

    useEffect(() => {
        setLoading(true)
        setError(undefined)

        // checked가 true이면 sale_products.json 요청
        // checked가 false이면 products.json 요청
        fetch(`/data/${salesOnly ? "sale_" : ""}products.json`)
            .then((res) => res.json())
            .then((data) => {
                console.log("네트워크에서 데이터를 잘 불러옴")
                setProducts(data)
            })
            .catch((error) => setError("에러가 발생함!"))
            .finally(() => setLoading(false))

        return () => {
            console.log("데이터 처리 완료")
        }
    }, [salesOnly])

    // ProductHook 컴포넌트에서 사용할 값 반환
    return [
        loading,
        error,
        products 
    ]
}