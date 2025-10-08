// src/data/products.js
export const categories = [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'electronics', name: 'อิเล็กทรอนิกส์' },
    { id: 'clothing', name: 'เสื้อผ้า' },
    { id: 'books', name: 'หนังสือ' },
    { id: 'Soyjak', name: 'Soyjak' }
];

// ข้อมูลสินค้าพื้นฐาน + Challenge 1
export const products = [
    {
        id: 1,
        name: 'iPhone 15 Pro',
        category: 'electronics',
        price: 45900,
        originalPrice: 49900,
        discount: 8,
        image: 'https://placehold.co/300x300/007bff/ffffff?text=iPhone+15',
        description: 'สมาร์ทโฟนล่าสุดจาก Apple',
        inStock: true,
        rating: 4.8
    },
    {
        id: 2,
        name: 'เสื้อยืดผ้าฝ้าย',
        category: 'clothing',
        price: 299,
        originalPrice: 399,
        discount: 25,
        image: 'https://placehold.co/300x300/ffc107/000000?text=T-Shirt',
        description: 'เสื้อยืดผ้าฝ้าย 100% นุ่มสบาย',
        inStock: true,
        rating: 4.2
    },
    {
        id: 3,
        name: 'หนังสือ React.js Guide',
        category: 'books',
        price: 650,
        originalPrice: 750,
        discount: 13,
        image: 'https://placehold.co/300x300/17a2b8/ffffff?text=React+Book',
        description: 'คู่มือเรียนรู้ React.js ฉบับสมบูรณ์',
        inStock: false,
        rating: 4.7
    },
    {
        id: 4,
        name: 'Shroomjak',
        category: 'Soyjak',
        price: 9999,
        originalPrice: 12999,
        discount: 23,
        image: 'https://cdn.discordapp.com/attachments/1045746304510337144/1423562711798648932/849_-_SoyBooru.png?ex=68e75b17&is=68e60997&hm=e969276643f2c2b3306ec536e98fb16e0f9c0573bb489394820df78e299c6720&',
        description: 'Shroomjak',
        inStock: true,
        rating: 5
    },
    {
        id: 5,
        name: 'CalmJak',
        category: 'Soyjak',
        price: 9999,
        originalPrice: 11999,
        discount: 17,
        image: 'https://cdn.discordapp.com/attachments/1045746304510337144/1423562397645410325/2172_-_SoyBooru.png?ex=68e75acc&is=68e6094c&hm=99cfac5018c71fcad3e45ae8f357e8c24fcac63cf992159d3963ae8f61b8a1fc&',
        description: 'Calmjak',
        inStock: true,
        rating: 5
    },
    {
        id: 6,
        name: 'Impjak',
        category: 'Soyjak',
        price: 9999,
        originalPrice: 13999,
        discount: 29,
        image: 'https://cdn.discordapp.com/attachments/1045746304510337144/1423922869951529101/Impjak-1.png?ex=68e75903&is=68e60783&hm=bc46c4d43ca6b9edf600dadd759ed428e0802642e6d3f43fd13f13b6723781df&',
        description: 'Impjak',
        inStock: true,
        rating: 5
    },
    {
        id: 7,
        name: 'Dr.Soystein',
        category: 'Soyjak',
        price: 9999,
        originalPrice: 14999,
        discount: 33,
        image: 'https://cdn.discordapp.com/attachments/1045746304510337144/1423560755311153202/800px-Soystein2.png?ex=68e75944&is=68e607c4&hm=6a6a47500706b012fd6a12bbf1659ffe2cb862901e1efeb52e702247e13168ae&',
        description: 'Dr.Soystein',
        inStock: true,
        rating: 5
    } 
];
