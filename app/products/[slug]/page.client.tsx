"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

function ProductCompare({ productName }: { productName?: string }) {
  // Check if this is a sweatbag product
  const isSweatbag = productName?.toLowerCase().includes('sweatbag')
  
  if (isSweatbag) {
    return (
      <div className="space-y-4">
        {/* Desktop Table for Sweatbag */}
        <div className="hidden lg:block overflow-x-auto rounded-2xl border border-gray-300 shadow-sm">
          <table className="min-w-[600px] border-collapse w-full text-center text-sm">
            <tbody>
              <tr className="border">
                <td className="border p-2 font-medium bg-gray-50">Tên sản phẩm</td>
                <td colSpan={2} className="border p-2">Sweatbag Gaming</td>
              </tr>
              <tr className="border">
                <td className="border p-2 font-medium bg-gray-50">Chủng loại</td>
                <td className="border p-2">Single</td>
                <td className="border p-2">Pack</td>
              </tr>
              <tr className="border">
                <td className="border p-2 font-medium bg-gray-50">Số lượng</td>
                <td className="border p-2">1 sweatbag</td>
                <td className="border p-2">3 sweatbag</td>
              </tr>
              <tr className="border">
                <td className="border p-2 font-medium bg-gray-50">Chất liệu</td>
                <td colSpan={2} className="border p-2">Vải cotton 100%</td>
              </tr>
              <tr className="border">
                <td className="border p-2 font-medium bg-gray-50">Màu sắc</td>
                <td colSpan={2} className="border p-2">Đen</td>
              </tr>
              <tr className="border">
                <td className="border p-2 font-medium bg-gray-50">Kích thước</td>
                <td colSpan={2} className="border p-2">20x15cm</td>
              </tr>
              <tr className="border">
                <td className="border p-2 font-medium bg-gray-50">Mục đích sử dụng</td>
                <td colSpan={2} className="border p-2">Bảo vệ thiết bị gaming khỏi mồ hôi tay</td>
              </tr>
              <tr className="border">
                <td className="border p-2 font-medium bg-gray-50">Giá</td>
                <td className="border p-2">49.000 VNĐ</td>
                <td className="border p-2">109.000 VNĐ</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile/Tablet Card for Sweatbag */}
        <div className="lg:hidden space-y-4">
          {/* Single Edition */}
          <div className="rounded-2xl border border-gray-300 shadow-sm overflow-hidden">
            <div className="bg-gray-100 p-3 font-semibold text-center">Sweatbag Single</div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium text-gray-600">Số lượng:</div>
                <div className="text-sm">1 sweatbag</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium text-gray-600">Chất liệu:</div>
                <div className="text-sm">Vải cotton 100%</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium text-gray-600">Màu sắc:</div>
                <div className="text-sm">Đen</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium text-gray-600">Giá:</div>
                <div className="text-sm">49.000 VNĐ</div>
              </div>
            </div>
          </div>

          {/* Pack Edition */}
          <div className="rounded-2xl border border-gray-300 shadow-sm overflow-hidden">
            <div className="bg-gray-100 p-3 font-semibold text-center">Sweatbag Pack</div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium text-gray-600">Số lượng:</div>
                <div className="text-sm">3 sweatbag</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium text-gray-600">Chất liệu:</div>
                <div className="text-sm">Vải cotton 100%</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium text-gray-600">Màu sắc:</div>
                <div className="text-sm">Đen</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium text-gray-600">Giá:</div>
                <div className="text-sm">109.000 VNĐ</div>
              </div>
            </div>
          </div>

          {/* Common Features */}
          <div className="rounded-2xl border border-gray-300 shadow-sm overflow-hidden">
            <div className="bg-gray-100 p-3 font-semibold text-center">Thông tin chung</div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium text-gray-600">Kích thước:</div>
                <div className="text-sm">20x15cm</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm font-medium text-gray-600">Mục đích:</div>
                <div className="text-sm">Bảo vệ thiết bị gaming</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto rounded-2xl border border-gray-300 shadow-sm">
        <table className="min-w-[900px] border-collapse w-full text-center text-sm">
          <tbody>
            <tr className="border">
              <td className="border p-2 font-medium bg-gray-50">Tên sản phẩm</td>
              <td colSpan={8} className="border p-2">
                Bàn di chuột chơi game Esports God Chosen
              </td>
            </tr>

            <tr className="border">
              <td className="border p-2 font-medium bg-gray-50">Chủng loại</td>
              <td colSpan={4} className="border p-2">Air</td>
              <td colSpan={4} className="border p-2">Pro</td>
            </tr>

            <tr className="border bg-gray-100">
              <td className="border p-2 font-medium">Phân loại</td>
              <td className="border p-2">Ares</td>
              <td className="border p-2">Apollo</td>
              <td className="border p-2">Artemis99</td>
              <td className="border p-2">Chaos</td>
              <td className="border p-2">Ares</td>
              <td className="border p-2">Apollo</td>
              <td className="border p-2">Artemis99</td>
              <td className="border p-2">Ares</td>
            </tr>

            <tr>
              <td className="border p-2 font-medium bg-gray-50">Vật liệu</td>
              <td colSpan={8} className="border p-2">Sợi tổng hợp chuyên dụng</td>
            </tr>

            <tr>
              <td className="border p-2 font-medium bg-gray-50">Thiết kế đường viền</td>
              <td colSpan={8} className="border p-2">
                Bo viền bên dưới bề mặt lót chuột
              </td>
            </tr>

            <tr>
              <td className="border p-2 font-medium bg-gray-50">Vật liệu đế</td>
              <td colSpan={4} className="border p-2">Cao su</td>
              <td colSpan={4} className="border p-2">Polyurethane Nhật Bản</td>
            </tr>

            <tr>
              <td className="border p-2 font-medium bg-gray-50">Game phù hợp</td>
              <td colSpan={8} className="border p-2">
                Các loại game FPS : CS2, Valorant, Apex Legend, ...
              </td>
            </tr>

            <tr className="border">
              <td className="border p-2 font-medium bg-gray-50">Màu sắc</td>
              <td className="border p-2">Đỏ/Đen</td>
              <td className="border p-2">Cam/Đen</td>
              <td className="border p-2">Matcha/Đen</td>
              <td className="border p-2">Tím/Đen</td>
              <td className="border p-2">Đỏ/Đen</td>
              <td className="border p-2">Cam/Đen</td>
              <td className="border p-2">Matcha/Đen</td>
              <td className="border p-2">Tím/Đen</td>
            </tr>

            <tr>
              <td className="border p-2 font-medium bg-gray-50">Kích thước</td>
              <td colSpan={8} className="border p-2">490x420x4mm</td>
            </tr>

            <tr>
              <td className="border p-2 font-medium bg-gray-50">Độ mềm</td>
              <td colSpan={4} className="border p-2">
                5.5/10 (nằm giữa Mid và Hard)
              </td>
              <td colSpan={4} className="border p-2">8.5/10 (Xsoft)</td>
            </tr>

            <tr>
              <td colSpan={9} className="border p-2 italic text-sm text-gray-600">
                *** Các loại độ mềm : Hard &lt; Mid &lt; Soft &lt; Xsoft &lt; UltraSoft
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile/Tablet Cards */}
      <div className="lg:hidden space-y-4">
        {/* Air Edition */}
        <div className="rounded-2xl border border-gray-300 shadow-sm overflow-hidden">
          <div className="bg-gray-100 p-3 font-semibold text-center">Air Edition</div>
          <div className="p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Phân loại:</div>
              <div className="text-sm">Ares, Apollo, Artemis99, Chaos</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Vật liệu đế:</div>
              <div className="text-sm">Cao su</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Độ mềm:</div>
              <div className="text-sm">5.5/10 (nằm giữa Mid và Hard)</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Màu sắc:</div>
              <div className="text-sm">Đỏ/Đen, Cam/Đen, Matcha/Đen, Tím/Đen</div>
            </div>
          </div>
        </div>

        {/* Pro Edition */}
        <div className="rounded-2xl border border-gray-300 shadow-sm overflow-hidden">
          <div className="bg-gray-100 p-3 font-semibold text-center">Pro Edition</div>
          <div className="p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Phân loại:</div>
              <div className="text-sm">Ares, Apollo, Artemis99, Ares</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Vật liệu đế:</div>
              <div className="text-sm">Polyurethane Nhật Bản</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Độ mềm:</div>
              <div className="text-sm">8.5/10 (Xsoft)</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Màu sắc:</div>
              <div className="text-sm">Đỏ/Đen, Cam/Đen, Matcha/Đen, Tím/Đen</div>
            </div>
          </div>
        </div>

        {/* Common Features */}
        <div className="rounded-2xl border border-gray-300 shadow-sm overflow-hidden">
          <div className="bg-gray-100 p-3 font-semibold text-center">Thông tin chung</div>
          <div className="p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Tên sản phẩm:</div>
              <div className="text-sm">Bàn di chuột chơi game Esports God Chosen</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Vật liệu:</div>
              <div className="text-sm">Sợi tổng hợp chuyên dụng</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Thiết kế:</div>
              <div className="text-sm">Bo viền bên dưới bề mặt lót chuột</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Game phù hợp:</div>
              <div className="text-sm">Các loại game FPS : CS2, Valorant, Apex Legend, ...</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium text-gray-600">Kích thước:</div>
              <div className="text-sm">490x420x4mm</div>
            </div>
          </div>
        </div>

        {/* Note */}
        <div className="rounded-2xl border border-gray-300 shadow-sm overflow-hidden">
          <div className="p-3 italic text-xs text-gray-600 text-center">
            *** Các loại độ mềm : Hard &lt; Mid &lt; Soft &lt; Xsoft &lt; UltraSoft
          </div>
        </div>
      </div>
    </div>
  );
}

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

// Mock product data
const products = {
  "chaos": {
    name: "Bàn di chuột chơi game Esports God Chosen - Chaos",
    category: "BÀN DI CHUỘT ESPORTS",
    price: "259.000 VNĐ",
    subtitle: "Chaos - Pad chuột gaming cao cấp",
    images: [
      "/chaos-1.jpg",
      "/chaos-2.jpg",
      "/chaos-3.jpg",
      "/chaos-4.jpg",
      "/chaos-5.jpg",
      "/chaos-air-den.png",
      "/chaos-air-tim.png",
      "/chaos-pro-den.png",
      "/chaos-pro-tim.png",
    ],
    features: [
      {
        title: "Vật liệu",
        description: "Sợi tổng hợp chuyên dụng.",
      },
      {
        title: "Thiết kế đường viền",
        description: "Bo viền bên dưới bề mặt lót chuột.",
      },
      {
        title: "Game phù hợp",
        description: "Các loại game FPS : CS2, Valorant, Apex Legend, ...",
      },
      {
        title: "Kích thước",
        description: "490x420x4mm",
      },
    ],
    editions: ["Air", "Pro"],
    colors: [
      { name: "Đen", value: "#000000" },
      { name: "Tím", value: "#9f8ac1" },
    ],
    // Thông tin chi tiết cho từng edition
    editionDetails: {
      "Air": {
        name: "Chaos Air",
        price: "259.000 VNĐ",
        features: [
          {
            title: "Vật liệu đế",
            description: "Cao su",
          },
          {
            title: "Độ mềm",
            description: "5.5/10 (nằm giữa Mid và Hard)",
          },
        ]
      },
      "Pro": {
        name: "Chaos Pro",
        price: "529.000 VNĐ",
        features: [
          {
            title: "Vật liệu đế",
            description: "Polyurethane Nhật Bản",
          },
          {
            title: "Độ mềm",
            description: "8.5/10 (Xsoft)",
          },
        ]
      }
    }
  },
  "ares": {
    name: "Bàn di chuột chơi game Esports God Chosen - Ares",
    category: "BÀN DI CHUỘT ESPORTS",
    price: "259.000 VNĐ",
    subtitle: "Ares - Pad chuột gaming cao cấp",
    images: [
      "/ares-1.jpg",
      "/ares-2.jpg",
      "/ares-3.jpg",
      "/ares-4.jpg",
      "/ares-5.png",
      "/ares-air-den.png",
      "/ares-air-do.png",
      "/ares-pro-den.png",
      "/ares-pro-do.png",
    ],
    features: [
      {
        title: "Vật liệu",
        description: "Sợi tổng hợp chuyên dụng.",
      },
      {
        title: "Thiết kế đường viền",
        description: "Bo viền bên dưới bề mặt lót chuột.",
      },
      {
        title: "Game phù hợp",
        description: "Các loại game FPS : CS2, Valorant, Apex Legend, ...",
      },
      {
        title: "Kích thước",
        description: "490x420x4mm",
      },
    ],
    editions: ["Air", "Pro"],
    colors: [
      { name: "Đen", value: "#000000" },
      { name: "Đỏ", value: "#ee2928" },
    ],
    // Thông tin chi tiết cho từng edition
    editionDetails: {
      "Air": {
        name: "Ares Air",
        price: "259.000 VNĐ",
        features: [
          {
            title: "Vật liệu đế",
            description: "Cao su",
          },
          {
            title: "Độ mềm",
            description: "5.5/10 (nằm giữa Mid và Hard)",
          },
        ]
      },
      "Pro": {
        name: "Ares Pro",
        price: "529.000 VNĐ",
        features: [
          {
            title: "Vật liệu đế",
            description: "Polyurethane Nhật Bản",
          },
          {
            title: "Độ mềm",
            description: "8.5/10 (Xsoft)",
          },
        ]
      }
    }
  },
  "apollo": {
    name: "Bàn di chuột chơi game Esports God Chosen - Apollo",
    category: "BÀN DI CHUỘT ESPORTS",
    price: "259.000 VNĐ",
    subtitle: "Apollo - Pad chuột gaming cao cấp",
    images: [
      "/apollo-1.jpg",
      "/apollo-2.jpg",
      "/apollo-3.jpg",
      "/apollo-4.jpg",
      "/apollo-5.jpg",
      "/apollo-air-den.png",
      "/apollo-air-cam.png",
      "/apollo-pro-den.png",
      "/apollo-pro-cam.png",
    ],
    features: [
      {
        title: "Vật liệu",
        description: "Sợi tổng hợp chuyên dụng.",
      },
      {
        title: "Thiết kế đường viền",
        description: "Bo viền bên dưới bề mặt lót chuột.",
      },
      {
        title: "Game phù hợp",
        description: "Các loại game FPS : CS2, Valorant, Apex Legend, ...",
      },
      {
        title: "Kích thước",
        description: "490x420x4mm",
      },
    ],
    editions: ["Air", "Pro"],
    colors: [
      { name: "Đen", value: "#000000" },
      { name: "Cam", value: "#f26a23" },
    ],
    // Thông tin chi tiết cho từng edition
    editionDetails: {
      "Air": {
        name: "Apollo Air",
        price: "259.000 VNĐ",
        features: [
          {
            title: "Vật liệu đế",
            description: "Cao su",
          },
          {
            title: "Độ mềm",
            description: "5.5/10 (nằm giữa Mid và Hard)",
          },
        ]
      },
      "Pro": {
        name: "Apollo Pro",
        price: "529.000 VNĐ",
        features: [
          {
            title: "Vật liệu đế",
            description: "Polyurethane Nhật Bản",
          },
          {
            title: "Độ mềm",
            description: "8.5/10 (Xsoft)",
          },
        ]
      }
    }
  },
  "artemis99": {
    name: "Bàn di chuột chơi game Esports God Chosen - Artemis99",
    category: "BÀN DI CHUỘT ESPORTS",
    price: "259.000 VNĐ",
    subtitle: "Artemis99 - Pad chuột gaming cao cấp",
    images: [
      "/artemis-1.jpg",
      "/artemis-2.jpg",
      "/artemis-3.jpg",
      "/artemis-4.jpg",
      "/artemis-5.jpg",
      "/artemis-air-den.png",
      "/artemis-air-xanh.png",
      "/artemis-pro-den.png",
      "/artemis-pro-xanh.png",
    ],
    features: [
      {
        title: "Vật liệu",
        description: "Sợi tổng hợp chuyên dụng.",
      },
      {
        title: "Thiết kế đường viền",
        description: "Bo viền bên dưới bề mặt lót chuột.",
      },
      {
        title: "Game phù hợp",
        description: "Các loại game FPS : CS2, Valorant, Apex Legend, ...",
      },
      {
        title: "Kích thước",
        description: "490x420x4mm",
      },
    ],
    editions: ["Air", "Pro"],
    colors: [
      { name: "Đen", value: "#000000" },
      { name: "Xanh", value: "#afd23b" },
    ],
    // Thông tin chi tiết cho từng edition
    editionDetails: {
      "Air": {
        name: "Artemis99 Air",
        price: "259.000 VNĐ",
        features: [
          {
            title: "Vật liệu đế",
            description: "Cao su",
          },
          {
            title: "Độ mềm",
            description: "5.5/10 (nằm giữa Mid và Hard)",
          },
        ]
      },
      "Pro": {
        name: "Artemis99 Pro", 
        price: "529.000 VNĐ",
        features: [
          {
            title: "Vật liệu đế",
            description: "Polyurethane Nhật Bản",
          },
          {
            title: "Độ mềm",
            description: "8.5/10 (Xsoft)",
          },
        ]
      }
    }
  },
  "sweatbag": {
    name: "Sweatbag Gaming",
    category: "SWEATBAG",
    price: "49.000 VNĐ",
    subtitle: "Sweatbag - Phụ kiện gaming tiện ích",
    images: [
      "/sweatbag-1.jpg",
      "/sweatbag-2.jpg",
      "/sweatbag-3.jpg",
      "/sweatbag-4.jpg",
      "/sweatbag-5.jpg",
      "/sweatbag-6.jpg",
      "/sweatbag-7.jpg",
    ],
    features: [
      {
        title: "Chất liệu",
        description: "Vải cotton cao cấp, thấm hút mồ hôi tốt.",
      },
      {
        title: "Thiết kế",
        description: "Thiết kế gọn nhẹ, dễ mang theo.",
      },
      {
        title: "Mục đích sử dụng",
        description: "Bảo vệ thiết bị gaming khỏi mồ hôi tay.",
      },
      {
        title: "Kích thước",
        description: "20x15cm",
      },
    ],
    editions: ["Single", "Pack"],
    colors: [
      { name: "Đen", value: "#000000" },
    ],
    // Thông tin chi tiết cho từng edition
    editionDetails: {
      "Single": {
        name: "Sweatbag Single",
        price: "49.000 VNĐ",
        features: [
          {
            title: "Số lượng",
            description: "1 sweatbag",
          },
          {
            title: "Chất liệu",
            description: "Vải cotton 100%",
          },
          {
            title: "Màu sắc",
            description: "Đen",
          },
        ]
      },
      "Pack": {
        name: "Sweatbag Pack",
        price: "109.000 VNĐ",
        features: [
          {
            title: "Số lượng",
            description: "3 sweatbag",
          },
          {
            title: "Chất liệu",
            description: "Vải cotton 100%",
          },
          {
            title: "Màu sắc",
            description: "Đen",
          },
        ]
      }
    }
  },
}

export default function ClientProductPage({ params }: { params: { slug: string } }) {
  const product = products[params.slug as keyof typeof products]
  const [selectedEdition, setSelectedEdition] = useState("Air")
  const [selectedColor, setSelectedColor] = useState("")
  const [selectedImage, setSelectedImage] = useState(0)

  // Get available images for current edition and color
  const getAvailableImages = useCallback(() => {
    // Simply return all images without modification
    return product.images
  }, [product.images])

  // Set default edition based on product
  useEffect(() => {
    if (product) {
      if (product.editions.includes("Single")) {
        setSelectedEdition("Single")
      } else if (product.editions.includes("Basic")) {
        setSelectedEdition("Basic")
      } else if (product.editions.includes("Standard")) {
        setSelectedEdition("Standard")
      } else {
        setSelectedEdition("Air")
      }
    }
  }, [product])

  // Initialize selected image to show first image (artemis-1.jpg)
  useEffect(() => {
    setSelectedImage(0)
  }, [])

  // Reset selected image when color changes (mapping to color-specific image)
  useEffect(() => {
    if (selectedColor) {
      const availableImages = getAvailableImages()
      
      // Find the index of the mockup image for the selected edition and color
      let productName = 'artemis' // default
      if (product.name.toLowerCase().includes('apollo')) productName = 'apollo'
      else if (product.name.toLowerCase().includes('chaos')) productName = 'chaos'
      else if (product.name.toLowerCase().includes('ares')) productName = 'ares'
      else if (product.name.toLowerCase().includes('sweatbag')) productName = 'sweatbag'
      
      // Map color names to file suffixes
      const colorMap: Record<string, string> = {
        "Đen": "den",
        "Xanh": "xanh", 
        "Cam": "cam",
        "Tím": "tim",
        "Đỏ": "do"
      }
      
      const colorSuffix = colorMap[selectedColor]
      if (colorSuffix) {
        const mockupIndex = availableImages.findIndex(img => {
          if (selectedEdition === "Air") {
            return img.includes(`${productName}-air-${colorSuffix}.png`)
          } else if (selectedEdition === "Pro") {
            return img.includes(`${productName}-pro-${colorSuffix}.png`)
          }
          return false
        })
        
        if (mockupIndex !== -1) {
          setSelectedImage(mockupIndex)
        }
      }
    }
  }, [selectedColor, getAvailableImages, product.name, selectedEdition])

  const goToPreviousImage = () => {
    const availableImages = getAvailableImages()
    setSelectedImage((prev) => (prev - 1 + availableImages.length) % availableImages.length)
  }

  const goToNextImage = () => {
    const availableImages = getAvailableImages()
    setSelectedImage((prev) => (prev + 1) % availableImages.length)
  }

  // Handle image click to auto-select corresponding color
  const handleImageClick = (imageIndex: number) => {
    setSelectedImage(imageIndex)
    
    const clickedImage = product.images[imageIndex]
    
    // Check if this is a mockup image and extract color info
    let productName = 'artemis' // default
    if (product.name.toLowerCase().includes('apollo')) productName = 'apollo'
    else if (product.name.toLowerCase().includes('chaos')) productName = 'chaos'
    else if (product.name.toLowerCase().includes('ares')) productName = 'ares'
    else if (product.name.toLowerCase().includes('sweatbag')) productName = 'sweatbag'
    
    // Check if it's an Air mockup image
    if (clickedImage.includes(`${productName}-air-`) && clickedImage.includes('.png')) {
      if (clickedImage.includes('-den.png')) {
        setSelectedColor("Đen")
        setSelectedEdition("Air")
      } else if (clickedImage.includes('-xanh.png')) {
        setSelectedColor("Xanh")
        setSelectedEdition("Air")
      } else if (clickedImage.includes('-cam.png')) {
        setSelectedColor("Cam")
        setSelectedEdition("Air")
      } else if (clickedImage.includes('-tim.png')) {
        setSelectedColor("Tím")
        setSelectedEdition("Air")
      } else if (clickedImage.includes('-do.png')) {
        setSelectedColor("Đỏ")
        setSelectedEdition("Air")
      }
    }
    // Check if it's a Pro mockup image
    else if (clickedImage.includes(`${productName}-pro-`) && clickedImage.includes('.png')) {
      if (clickedImage.includes('-den.png')) {
        setSelectedColor("Đen")
        setSelectedEdition("Pro")
      } else if (clickedImage.includes('-xanh.png')) {
        setSelectedColor("Xanh")
        setSelectedEdition("Pro")
      } else if (clickedImage.includes('-cam.png')) {
        setSelectedColor("Cam")
        setSelectedEdition("Pro")
      } else if (clickedImage.includes('-tim.png')) {
        setSelectedColor("Tím")
        setSelectedEdition("Pro")
      } else if (clickedImage.includes('-do.png')) {
        setSelectedColor("Đỏ")
        setSelectedEdition("Pro")
      }
    }
  }

  // Get the appropriate image based on selected edition and color
  const getCurrentImage = () => {
    const availableImages = getAvailableImages()
    return availableImages[selectedImage] || "/placeholder.svg"
  }

  if (!product) {
    return <div>Product not found</div>
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Trang chủ
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-foreground transition-colors">
              Tất cả sản phẩm
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>
      </div>

      <main className="flex-1">
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
              {/* Left: Image Gallery */}
              <div className="flex flex-col gap-4">
                {/* Main Image */}
                <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={getCurrentImage()}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                  
                  {/* Navigation Arrows */}
                  <button 
                    onClick={goToPreviousImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors z-10"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  
                  <button 
                    onClick={goToNextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors z-10"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  
                </div>

                {/* Thumbnails */}
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {getAvailableImages().map((image, index) => (
                    <button
                      key={index}
                      onClick={() => handleImageClick(index)}
                      className={`relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                        selectedImage === index ? "border-foreground" : "border-transparent hover:border-border"
                      }`}
                    >
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`View ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Product Info */}
              <div className="space-y-6">
                {/* Category */}
                <div className="text-sm font-semibold tracking-wider text-muted-foreground">{product.category}</div>

                {/* Product Name */}
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">
                    {
                      (product.editionDetails &&
                        selectedEdition in product.editionDetails &&
                        (product.editionDetails as Record<string, { name?: string }>)[selectedEdition]?.name) ||
                      product.name
                    }
                  </h1>
                </div>

                {/* Price */}
                <div className="text-3xl font-bold">
                  {(() => {
                    const price = (product.editionDetails &&
                      selectedEdition in product.editionDetails &&
                      (product.editionDetails as Record<string, { price: string }>)[selectedEdition]?.price
                    ) || product.price;
                    
                    // Convert USD to VND (multiply by 1000 for simplicity)
                    if (typeof price === 'string' && price.includes('$')) {
                      const numericPrice = parseFloat(price.replace('$', ''));
                      return `Chỉ từ ${(numericPrice * 1000).toLocaleString('vi-VN')} VNĐ`;
                    }
                    return price;
                  })()}
                </div>

                {/* Subtitle */}
                <div className="text-base font-semibold">{product.subtitle}</div>

                {/* Features List */}
                <ul className="space-y-3">
                  {/* Common features */}
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="text-foreground">•</span>
                      <div>
                        <span className="font-semibold">{feature.title}</span>
                        <span className="text-muted-foreground">: {feature.description}</span>
                      </div>
                    </li>
                  ))}
                  {/* Edition-specific features */}
                  {product.editionDetails &&
                    selectedEdition in product.editionDetails &&
                    Array.isArray(
                      (product.editionDetails as Record<string, { features?: { title: string; description: string }[] }>)[selectedEdition]?.features
                    ) &&
                    (
                      (product.editionDetails as Record<string, { features: { title: string; description: string }[] }>)[selectedEdition]?.features ?? []
                    ).map(
                      (feature: { title: string; description: string }, index: number) => (
                        <li key={`edition-${index}`} className="flex gap-3">
                          <span className="text-foreground">•</span>
                          <div>
                            <span className="font-semibold">{feature.title}</span>
                            <span className="text-muted-foreground">: {feature.description}</span>
                          </div>
                        </li>
                      )
                    )}
                </ul>

                {/* Edition Selector */}
                <div className="space-y-3">
                  <div className="text-sm">
                    <span className="font-semibold">Edition:</span> {selectedEdition}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.editions.map((edition) => (
                      <button
                        key={edition}
                        onClick={() => setSelectedEdition(edition)}
                        className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors ${
                          selectedEdition === edition
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-foreground"
                        }`}
                      >
                        {edition}
                      </button>
                    ))}
                  </div>
                </div>


                {/* Color Selector */}
                <div className="space-y-3">
                  <div className="text-sm">
                    <span className="font-semibold">Color:</span> {selectedColor}
                  </div>
                  <div className="flex gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-16 h-16 rounded-md border-2 transition-all ${
                          selectedColor === color.name
                            ? "border-foreground"
                            : "border-border hover:border-foreground"
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      >
                        {color.name === "White" && <div className="w-full h-full border border-border/20 rounded-md" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add to Cart Button - Hidden */}
                {/* <Button size="lg" className="w-full bg-foreground hover:bg-foreground/90 text-background font-semibold">
                  Add to Cart
                </Button> */}
              </div>
            </div>
            </div>
          </section>

          {/* Product Info Images */}
          <section className="bg-white">
            <div className="w-full">
              <h2 className="text-3xl font-bold text-center py-16 px-4">Thông tin sản phẩm</h2>
              
              <div className="relative w-full">
                {product.name.toLowerCase().includes('sweatbag') ? (
                  // Only show sweatbag-info-1 for sweatbag products
                  <div className="w-full">
                    <Image
                      src="/sweatbag-info-1.jpg"
                      alt={`${product.name} Info`}
                      width={1920}
                      height={1080}
                      className="w-full h-auto object-cover"
                      priority
                    />
                  </div>
                ) : (
                  // Show all info images for other products
                  [1, 2, 3, 4, 5].map((num, index) => (
                    <div 
                      key={num} 
                      className={`w-full ${index > 0 ? 'absolute top-0 left-0' : 'relative'}`}
                      style={{ zIndex: 5 - index }}
                    >
                      <Image
                        src={`/${product.name.toLowerCase().includes('apollo') ? 'apollo' : 
                               product.name.toLowerCase().includes('chaos') ? 'chaos' :
                               product.name.toLowerCase().includes('ares') ? 'ares' : 'artemis'}-info-${num}.jpg`}
                        alt={`${product.name} Info ${num}`}
                        width={1920}
                        height={1080}
                        className="w-full h-auto object-cover"
                        priority={num === 1}
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>

          {/* Additional Product Info Images - Only for non-sweatbag products */}
          {!product.name.toLowerCase().includes('sweatbag') && (
            <div className="w-full" style={{ margin: 0, padding: 0, lineHeight: 0 }}>
              {[2, 3, 4, 5].map((num) => (
                <div key={`additional-${num}`} className="w-full" style={{ margin: 0, padding: 0, lineHeight: 0, display: 'block' }}>
                  <Image
                    src={`/${product.name.toLowerCase().includes('apollo') ? 'apollo' : 
                           product.name.toLowerCase().includes('chaos') ? 'chaos' :
                           product.name.toLowerCase().includes('ares') ? 'ares' : 'artemis'}-info-${num}.jpg`}
                    alt={`${product.name} Info ${num}`}
                    width={1920}
                    height={1080}
                    className="w-full h-auto"
                    style={{ 
                      display: 'block',
                      margin: 0,
                      padding: 0,
                      lineHeight: 0,
                      verticalAlign: 'top'
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Specifications Table */}
        <section className="py-16 bg-neutral-50">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">Specifications</h2>
              
              <ProductCompare productName={product.name} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
