import React, { useState, createElement } from 'react';
import { PriceListHeader, HeaderData } from '../components/PriceListHeader';
import { PriceListTable, CustomerType } from '../components/PriceListTable';
import { AddOnTable } from '../components/AddOnTable';
import { PriceListFooter, FooterData } from '../components/PriceListFooter';
import {
  initialPriceListData,
  initialAddOnData,
  Product,
  generateId } from
'../data/priceList';
import { DownloadIcon, PrinterIcon } from 'lucide-react';
export function PriceList() {
  const [data, setData] = useState(initialPriceListData);
  const [addOnData, setAddOnData] = useState(initialAddOnData);
  const [activeCustomer, setActiveCustomer] = useState<CustomerType>(null);
  const [headerData, setHeaderData] = useState<HeaderData>({
    companyName: 'SAMUDRA SEAFOOD',
    subtitle: 'Premium Fresh Seafood Supplier',
    title: 'Price List - March 2026',
    tagline1: 'PREMIUM',
    tagline2: 'QUALITY',
    logoUrl: null
  });
  const [footerData, setFooterData] = useState<FooterData>({
    phone: '+1 (555) 123-4567',
    email: 'sales@samudraseafood.com',
    address: '88 Harbor Pier, Port City, CA 90210',
    terms: [
    'Prices are subject to change without prior notice.',
    'Prices exclude applicable taxes.',
    'Minimum order for free delivery is 50 KG.',
    'Payment terms: Cash Before Delivery unless otherwise agreed.',
    'Goods sold are non-returnable unless quality defects are reported upon receipt.']

  });
  const handleHeaderChange = (
  field: keyof HeaderData,
  value: string | null) =>
  {
    setHeaderData((prev) => ({
      ...prev,
      [field]: value
    }));
  };
  const handleFooterChange = (field: keyof FooterData, value: any) => {
    setFooterData((prev) => ({
      ...prev,
      [field]: value
    }));
  };
  const updateItem = (
  categoryId: string,
  itemId: string,
  field: keyof Product,
  value: any) =>
  {
    setData((prev) =>
    prev.map((cat) => {
      if (cat.id !== categoryId) return cat;
      return {
        ...cat,
        items: cat.items.map((item) =>
        item.id === itemId ?
        {
          ...item,
          [field]: value
        } :
        item
        )
      };
    })
    );
  };
  const addItem = (categoryId: string) => {
    const newItem: Product = {
      id: generateId(),
      code: 'NEW-001',
      description: 'New Product',
      brand: 'Brand Name',
      gradingSize: 'Size',
      kgSize: '10 KG',
      availability: 'In Stock',
      fishShopPrice: 0,
      restaurantPrice: 0,
      wholesalePrice: 0,
      palletBuyPrice: 0
    };
    setData((prev) =>
    prev.map((cat) =>
    cat.id === categoryId ?
    {
      ...cat,
      items: [...cat.items, newItem]
    } :
    cat
    )
    );
  };
  const removeItem = (categoryId: string, itemId: string) => {
    setData((prev) =>
    prev.map((cat) => {
      if (cat.id !== categoryId) return cat;
      return {
        ...cat,
        items: cat.items.filter((item) => item.id !== itemId)
      };
    })
    );
  };
  const updateCategoryName = (categoryId: string, newName: string) => {
    setData((prev) =>
    prev.map((cat) =>
    cat.id === categoryId ?
    {
      ...cat,
      name: newName
    } :
    cat
    )
    );
  };
  const addCategory = () => {
    setData((prev) => [
    ...prev,
    {
      id: generateId(),
      name: 'NEW CATEGORY',
      items: [
      {
        id: generateId(),
        code: 'NEW-001',
        description: 'New Product',
        brand: 'Brand Name',
        gradingSize: 'Size',
        kgSize: '10 KG',
        availability: 'In Stock' as const,
        fishShopPrice: 0,
        restaurantPrice: 0,
        wholesalePrice: 0,
        palletBuyPrice: 0
      }]

    }]
    );
  };
  const removeCategory = (categoryId: string) => {
    setData((prev) => prev.filter((cat) => cat.id !== categoryId));
  };
  // Export CSV - only exports selected customer's price if one is selected
  const exportCSV = () => {
    let headers: string[];
    if (activeCustomer === 'Fish Shop') {
      headers = [
      'Category',
      'Code',
      'Product Description',
      'Brand',
      'Grading Size',
      'Kg Size',
      'Availability',
      'Price per KG ($)',
      'Pallet Buy Price ($)'];

    } else if (activeCustomer === 'Restaurant') {
      headers = [
      'Category',
      'Code',
      'Product Description',
      'Brand',
      'Grading Size',
      'Kg Size',
      'Availability',
      'Price per KG ($)',
      'Pallet Buy Price ($)'];

    } else if (activeCustomer === 'Wholesale') {
      headers = [
      'Category',
      'Code',
      'Product Description',
      'Brand',
      'Grading Size',
      'Kg Size',
      'Availability',
      'Price per KG ($)',
      'Pallet Buy Price ($)'];

    } else {
      headers = [
      'Category',
      'Code',
      'Product Description',
      'Brand',
      'Grading Size',
      'Kg Size',
      'Availability',
      'Fish Shop ($)',
      'Restaurant ($)',
      'Wholesale ($)',
      'Pallet Buy ($)'];

    }
    let csvContent = headers.join(',') + '\n';
    data.forEach((category) => {
      category.items.forEach((item) => {
        const base = [
        `"${category.name}"`,
        `"${item.code}"`,
        `"${item.description}"`,
        `"${item.brand}"`,
        `"${item.gradingSize}"`,
        `"${item.kgSize}"`,
        `"${item.availability}"`];

        if (activeCustomer === 'Fish Shop') {
          base.push(String(item.fishShopPrice), String(item.palletBuyPrice));
        } else if (activeCustomer === 'Restaurant') {
          base.push(String(item.restaurantPrice), String(item.palletBuyPrice));
        } else if (activeCustomer === 'Wholesale') {
          base.push(String(item.wholesalePrice), String(item.palletBuyPrice));
        } else {
          base.push(
            String(item.fishShopPrice),
            String(item.restaurantPrice),
            String(item.wholesalePrice),
            String(item.palletBuyPrice)
          );
        }
        csvContent += base.join(',') + '\n';
      });
    });
    // Add-On section
    csvContent += '\nADD-ON SERVICES\n';
    if (activeCustomer) {
      csvContent += 'Code,Description,Unit,Price ($)\n';
      addOnData.forEach((item) => {
        const price =
        activeCustomer === 'Fish Shop' ?
        item.fishShopPrice :
        activeCustomer === 'Restaurant' ?
        item.restaurantPrice :
        item.wholesalePrice;
        csvContent += `"${item.code}","${item.description}","${item.unit}",${price}\n`;
      });
    } else {
      csvContent +=
      'Code,Description,Unit,Fish Shop ($),Restaurant ($),Wholesale ($)\n';
      addOnData.forEach((item) => {
        csvContent += `"${item.code}","${item.description}","${item.unit}",${item.fishShopPrice},${item.restaurantPrice},${item.wholesalePrice}\n`;
      });
    }
    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    });
    const link = document.createElement('a');
    link.setAttribute('href', URL.createObjectURL(blob));
    link.setAttribute(
      'download',
      activeCustomer ?
      `price_list_${activeCustomer.toLowerCase().replace(' ', '_')}.csv` :
      'price_list_all.csv'
    );
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 print:bg-white print:p-0">
      <div className="mx-auto max-w-[1400px] bg-white p-6 shadow-xl sm:p-10 print:max-w-none print:shadow-none print:p-0">
        {/* App Toolbar */}
        <div className="mb-8 rounded-lg bg-slate-800 p-4 text-white print:hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
          <div>
            <h2 className="font-bold text-lg flex items-center gap-2">
              📝 Editable Price List App
            </h2>
            <p className="text-slate-300 text-sm mt-1">
              Click any text or number to edit. Select a customer type, then
              print to generate a customer-specific PDF.
            </p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={exportCSV}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-md transition-colors font-medium">
              
              <DownloadIcon className="w-4 h-4" />
              {activeCustomer ? `Export ${activeCustomer} CSV` : 'Export CSV'}
            </button>
            <button
              onClick={() => window.print()}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md transition-colors font-medium">
              
              <PrinterIcon className="w-4 h-4" />
              {activeCustomer ? `Print ${activeCustomer} PDF` : 'Print All'}
            </button>
          </div>
        </div>

        <PriceListHeader data={headerData} onChange={handleHeaderChange} />

        {/* Main Table */}
        <div className="my-6">
          <PriceListTable
            data={data}
            activeCustomer={activeCustomer}
            onCustomerChange={setActiveCustomer}
            updateItem={updateItem}
            addItem={addItem}
            removeItem={removeItem}
            updateCategoryName={updateCategoryName}
            addCategory={addCategory}
            removeCategory={removeCategory} />
          
        </div>

        {/* Add-On Table (below main table) */}
        <div className="my-6">
          <AddOnTable
            data={addOnData}
            activeCustomer={activeCustomer}
            onChange={setAddOnData} />
          
        </div>

        <PriceListFooter data={footerData} onChange={handleFooterChange} />

        <div className="mt-8 text-center text-xs text-slate-400">
          Generated on{' '}
          {new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
          . Confidential - For intended recipient only.
        </div>
      </div>
    </div>);

}