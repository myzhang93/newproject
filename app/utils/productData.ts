// 产品数据映射工具

export interface ProductInfo {
  id: string;
  name: string;
  category: string;
  images: string[];
  details: {
    placeOfOrigin: string;
    brandName: string;
    certification: string;
    modelNumber: string;
  };
  payment: {
    minimumOrderQuantity: string;
    packagingDetails: string;
    deliveryTime: string;
    paymentTerms: string;
    supplyAbility: string;
  };
}

// 从产品ID中提取产品信息
export function getProductFromId(productId: string): ProductInfo {
  // 默认产品数据
  const defaultProduct: ProductInfo = {
    id: productId,
    name: productId.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' '),
    category: 'Products',
    images: [
      '/product-image-1.jpg',
      '/product-image-2.jpg',
      '/product-image-3.jpg',
      '/product-image-4.jpg',
    ],
    details: {
      placeOfOrigin: 'China',
      brandName: 'SINOCOREDRILL',
      certification: 'ISO9001、OEM',
      modelNumber: 'N/A',
    },
    payment: {
      minimumOrderQuantity: 'N/A',
      packagingDetails: 'Sea Delivery Package',
      deliveryTime: 'Based on Detailed Order',
      paymentTerms: 'T/T, L/C',
      supplyAbility: 'Based on Detailed Order',
    },
  };

  // 特殊产品处理（完整匹配）
  if (productId.includes('diamond-core-bit-medium-to-hard') || productId === 'diamond-core-bit-medium-to-hard') {
    return {
      id: productId,
      name: 'Medium To Hard Formation Impregnated Diamond Core Drill Bit bq nq hq pq',
      category: 'Diamond Core Bit',
      images: [
        '/product-image-1.jpg',
        '/product-image-2.jpg',
        '/product-image-3.jpg',
        '/product-image-4.jpg',
      ],
      details: {
        placeOfOrigin: 'China',
        brandName: 'SINOCOREDRILL',
        certification: 'ISO9001、OEM',
        modelNumber: 'BWL NWL HWL PWL',
      },
      payment: {
        minimumOrderQuantity: 'N/A',
        packagingDetails: 'Sea Delivery Package',
        deliveryTime: 'Based on Detailed Order',
        paymentTerms: 'T/T, L/C',
        supplyAbility: 'Based on Detailed Order',
      },
    };
  }

  // 尝试从ID中解析分类和产品名
  // 格式: category-name-product-name-part1-part2...
  const parts = productId.split('-');
  
  // 分类映射
  const categoryMap: { [key: string]: string } = {
    'core': 'Core Drill Rig',
    'diamond': 'Diamond Core Bit',
    'reaming': 'Reaming Shells',
    'wireline': 'Wireline Core Barrel',
    'drill': 'Wireline Drill Rig',
    'horizontal': 'Horizontal Directional Drilling Rigs',
    'water': 'Water Well Drilling Rig',
    'cbm': 'CBM Drilling Rig',
    'hdd': 'HDD Drilling Tools',
    'tungsten': 'Tungsten Carbide Inserts',
    'mud': 'Drilling Mud Pumps',
    'oil': 'Top Drive Oil Rig',
    'penetration': 'Cone Penetration Test Apparatus',
    'underground': 'Underground Drill Rig',
    'welding': 'Plastic Pipe Welding Machine',
    'solar': 'Solar Photovoltaic Products',
    'rotary': 'Rotary Air Blowers',
  };

  // 尝试识别分类（从URL的前面部分）
  let category = 'Products';
  let categoryEndIndex = 0;
  
  // 查找可能的分类（通常是前1-4个单词）
  for (let i = 1; i <= Math.min(4, parts.length - 1); i++) {
    const categoryPart = parts.slice(0, i).join('-');
    for (const [key, value] of Object.entries(categoryMap)) {
      if (categoryPart.includes(key)) {
        category = value;
        categoryEndIndex = i;
        break;
      }
    }
    if (category !== 'Products') break;
  }

  // 提取产品名称（分类之后的部分）
  const productNameParts = parts.slice(categoryEndIndex || 1);
  const productName = productNameParts
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return {
    ...defaultProduct,
    category,
    name: productName || defaultProduct.name,
  };
}

