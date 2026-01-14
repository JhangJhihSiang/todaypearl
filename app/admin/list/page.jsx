'use client'

import { ShopContext } from '@/context/ShopContext'
import axios from 'axios'
import Image from 'next/image'
import React, { useContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const List = () => {

    const { token, currency } = useContext(ShopContext)

    const [list, setList] = useState([])
    
    // 1. 新增：篩選分類的狀態，預設為 '全部'
    const [filterCategory, setFilterCategory] = useState('全部')

    // 從後端抓取產品清單的函式   
    const fetchList = async () => {
        try {
            const response = await axios.get("/api/product/list")

            if (response.data.success) {
                setList(response.data.products);
            } else {
                toast.error(response.data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    // 移除產品的函式
    const removeProduct = async (productId) => {
        try {
            const response = await axios.post('/api/product/remove', { productId }, { headers: { Authorization: `Bearer ${token}` } })

            if (response.data.success) {
                toast.success(response.data.message, { autoClose: 500 })
                await fetchList() // 重新刷新列表
            } else {
                toast.error(response.data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        fetchList()
    }, [])

    return (
        <>
            {/* 標題與篩選控制區 */}
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3'>
                <p className='font-bold text-lg'>產品列表</p>

                <div className='flex items-center gap-2'>
                    <span className='text-sm text-gray-600'>分類篩選：</span>
                    <select 
                        onChange={(e) => setFilterCategory(e.target.value)}
                        value={filterCategory}
                        className='border px-3 py-1 rounded-md text-sm bg-white outline-none focus:ring-1 focus:ring-black'
                    >
                        <option value="全部">全部顯示</option>
                        <option value="戒指">戒指</option>
                        <option value="項鍊">項鍊</option>
                        <option value="耳環">耳環</option>
                        <option value="手環">手環</option>
                    </select>
                </div>
            </div>

            <div className='flex flex-col gap-2'>

                {/* 表格標題 (僅在桌面版顯示) */}
                <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center px-2 py-2 border bg-gray-100 text-sm font-semibold'>
                    <b>圖片</b>
                    <b>名稱</b>
                    <b>種類</b>
                    <b>價格</b>
                    <b className='text-center'>移除</b>
                </div>

                {/* 產品清單 */}
                {
                    [...list]
                        .reverse() // 先反轉，讓新上架的排前面
                        .filter((item) => filterCategory === '全部' ? true : item.category === filterCategory) // 執行過濾
                        .map((item, index) => {
                            return (
                                <div
                                    key={index}
                                    className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 px-2 py-2 border text-sm hover:bg-gray-50 transition-colors'
                                >
                                    <div className='w-12 h-12 relative'>
                                        <Image
                                            src={item.image[0]}
                                            fill
                                            style={{ objectFit: 'cover' }}
                                            alt={item.name}
                                            className='rounded'
                                        />
                                    </div>

                                    <p className='font-medium'>{item.name}</p>

                                    <p>{item.category}</p>

                                    <p className='font-semibold'>{currency}{item.price}</p>

                                    {/* 點擊Ｘ執行 removeProduct 函式 */}
                                    <p
                                        onClick={() => removeProduct(item._id)}
                                        className='text-right md:text-center cursor-pointer text-lg text-gray-400 hover:text-red-500 transition-colors font-bold'
                                    >
                                        X
                                    </p>
                                </div>
                            )
                        })
                }

                {/* 當篩選結果為空時的提示 */}
                {
                    list.length > 0 && 
                    list.filter(item => filterCategory === '全部' ? true : item.category === filterCategory).length === 0 && (
                        <div className='text-center py-10 text-gray-500'>
                            目前此分類下沒有任何產品。
                        </div>
                    )
                }
            </div>
        </>
    )
}

export default List