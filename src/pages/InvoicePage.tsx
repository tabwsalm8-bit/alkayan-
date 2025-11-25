import { useState } from 'react';
import { Download, FileSpreadsheet, Calculator, Plus, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner@2.0.3';
import * as XLSX from 'xlsx';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface InvoiceItem {
  id: string;
  productType: string;
  length: string;
  width: string;
  meters: string;
  quantity: string;
}

interface InvoiceData {
  customerName: string;
  phoneNumber: string;
  date: string;
  items: InvoiceItem[];
}

export function InvoicePage() {
  const [formData, setFormData] = useState<InvoiceData>({
    customerName: '',
    phoneNumber: '',
    date: new Date().toISOString().split('T')[0],
    items: []
  });

  const [currentItem, setCurrentItem] = useState<Partial<InvoiceItem>>({
    productType: '',
    length: '',
    width: '',
    meters: '',
    quantity: '1'
  });

  const [showItemForm, setShowItemForm] = useState(false);

  const handleMainFieldChange = (field: keyof Omit<InvoiceData, 'items'>, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleItemFieldChange = (field: keyof InvoiceItem, value: string) => {
    setCurrentItem(prev => ({ ...prev, [field]: value }));
  };

  const addItem = () => {
    if (!currentItem.productType) {
      toast.error('الرجاء اختيار نوع المنتج');
      return;
    }

    if (currentItem.productType === 'مطابخ' && !currentItem.meters) {
      toast.error('الرجاء إدخال عدد الأمتار للمطبخ');
      return;
    }

    if (currentItem.productType !== 'مطابخ' && (!currentItem.length || !currentItem.width)) {
      toast.error('الرجاء إدخال الطول والعرض');
      return;
    }

    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      productType: currentItem.productType || '',
      length: currentItem.length || '',
      width: currentItem.width || '',
      meters: currentItem.meters || '',
      quantity: currentItem.quantity || '1'
    };

    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));

    // Reset current item
    setCurrentItem({
      productType: '',
      length: '',
      width: '',
      meters: '',
      quantity: '1'
    });
    
    setShowItemForm(false);
    toast.success('تم إضافة الصنف بنجاح');
  };

  const removeItem = (id: string) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
    toast.success('تم حذف الصنف');
  };

  const calculateArea = (length: string, width: string) => {
    const l = parseFloat(length);
    const w = parseFloat(width);
    if (!isNaN(l) && !isNaN(w)) {
      return (l * w / 10000).toFixed(2); // Convert cm² to m²
    }
    return '-';
  };

  const exportToExcel = () => {
    if (!formData.customerName || !formData.phoneNumber || formData.items.length === 0) {
      toast.error('الرجاء ملء بيانات الزبون وإضافة صنف واحد على الأقل');
      return;
    }

    const exportData = formData.items.map(item => ({
      'اسم الزبون': formData.customerName,
      'رقم الهاتف': formData.phoneNumber,
      'التاريخ': formData.date,
      'نوع المنتج': item.productType,
      'الطول (سم)': item.length || '-',
      'العرض (سم)': item.width || '-',
      'المساحة (م²)': item.productType !== 'مطابخ' ? calculateArea(item.length, item.width) : '-',
      'الأمتار': item.meters || '-',
      'الكمية': item.quantity
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'الفاتورة');
    XLSX.writeFile(workbook, `فاتورة_${formData.customerName}_${formData.date}.xlsx`);
    
    toast.success('تم تصدير الفاتورة بنجاح');
  };

  const downloadPDF = async () => {
    if (!formData.customerName || !formData.phoneNumber || formData.items.length === 0) {
      toast.error('الرجاء ملء بيانات الزبون وإضافة صنف واحد على الأقل');
      return;
    }

    const element = document.getElementById('invoice-preview');
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`فاتورة_${formData.customerName}_${formData.date}.pdf`);
      
      toast.success('تم تنزيل الفاتورة بنجاح');
    } catch (error) {
      toast.error('حدث خطأ أثناء تنزيل الفاتورة');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12" dir="rtl">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-[#8B7355] rounded-full flex items-center justify-center">
              <Calculator className="text-white" size={32} />
            </div>
          </div>
          <h1 className="mb-4">إنشاء فاتورة جديدة</h1>
          <p className="text-xl text-neutral-600">
            أدخل بيانات الزبون والمنتجات لإنشاء فاتورة
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <Card className="p-8">
            <div dir="rtl">
              {/* Main Fields */}
              <div className="space-y-6 mb-8">
                <h3 className="text-lg pb-4 border-b">بيانات العميل</h3>
                
                <div>
                  <Label htmlFor="customerName" className="text-right block mb-2">
                    الاسم *
                  </Label>
                  <Input
                    id="customerName"
                    value={formData.customerName}
                    onChange={(e) => handleMainFieldChange('customerName', e.target.value)}
                    placeholder="أدخل اسم الزبون"
                    className="text-right"
                  />
                </div>

                <div>
                  <Label htmlFor="phoneNumber" className="text-right block mb-2">
                    رقم الهاتف *
                  </Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleMainFieldChange('phoneNumber', e.target.value)}
                    placeholder="أدخل رقم الهاتف"
                    className="text-right"
                  />
                </div>

                <div>
                  <Label htmlFor="date" className="text-right block mb-2">
                    التاريخ
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleMainFieldChange('date', e.target.value)}
                    className="text-right"
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg">الأصناف المضافة</h3>
                  <span className="text-sm text-neutral-600">({formData.items.length} صنف)</span>
                </div>

                {formData.items.length > 0 && (
                  <div className="space-y-3 mb-4">
                    {formData.items.map((item) => (
                      <div key={item.id} className="bg-neutral-50 p-4 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <p className="mb-1">{item.productType}</p>
                            <div className="text-sm text-neutral-600 space-y-1">
                              {item.productType === 'مطابخ' ? (
                                <p>الأمتار: {item.meters} متر</p>
                              ) : (
                                <>
                                  <p>الأبعاد: {item.length} × {item.width} سم</p>
                                  <p>المساحة: {calculateArea(item.length, item.width)} م²</p>
                                </>
                              )}
                              <p>الكمية: {item.quantity}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-600 hover:text-red-700 p-1"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Item Button/Form */}
              {!showItemForm ? (
                <Button
                  onClick={() => setShowItemForm(true)}
                  className="w-full bg-[#8B7355] hover:bg-[#6F5C44] text-white"
                  size="lg"
                >
                  <Plus className="ml-2" size={20} />
                  إضافة صنف
                </Button>
              ) : (
                <div className="border-2 border-[#8B7355]/20 rounded-lg p-6 space-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4>إضافة صنف جديد</h4>
                    <button
                      onClick={() => setShowItemForm(false)}
                      className="text-neutral-500 hover:text-neutral-700"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div>
                    <Label className="text-right block mb-2">
                      نوع المنتج *
                    </Label>
                    <Select
                      value={currentItem.productType}
                      onValueChange={(value) => handleItemFieldChange('productType', value)}
                    >
                      <SelectTrigger className="text-right">
                        <SelectValue placeholder="اختر نوع المنتج" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="باب داخلي">باب داخلي</SelectItem>
                        <SelectItem value="باب خارجي">باب خارجي</SelectItem>
                        <SelectItem value="باب مروحة">باب مروحة</SelectItem>
                        <SelectItem value="قفص فقط">قفص فقط</SelectItem>
                        <SelectItem value="مطابخ">مطابخ</SelectItem>
                        <SelectItem value="أثاث">أثاث</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {currentItem.productType === 'مطابخ' ? (
                    <div>
                      <Label className="text-right block mb-2">
                        عدد الأمتار *
                      </Label>
                      <Input
                        type="number"
                        step="0.1"
                        value={currentItem.meters}
                        onChange={(e) => handleItemFieldChange('meters', e.target.value)}
                        placeholder="أدخل عدد الأمتار"
                        className="text-right"
                      />
                    </div>
                  ) : currentItem.productType ? (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-right block mb-2">
                          الطول (سم) *
                        </Label>
                        <Input
                          type="number"
                          value={currentItem.length}
                          onChange={(e) => handleItemFieldChange('length', e.target.value)}
                          placeholder="الطول"
                          className="text-right"
                        />
                      </div>
                      <div>
                        <Label className="text-right block mb-2">
                          العرض (سم) *
                        </Label>
                        <Input
                          type="number"
                          value={currentItem.width}
                          onChange={(e) => handleItemFieldChange('width', e.target.value)}
                          placeholder="العرض"
                          className="text-right"
                        />
                      </div>
                    </div>
                  ) : null}

                  {currentItem.productType && (
                    <div>
                      <Label className="text-right block mb-2">
                        الكمية
                      </Label>
                      <Input
                        type="number"
                        min="1"
                        value={currentItem.quantity}
                        onChange={(e) => handleItemFieldChange('quantity', e.target.value)}
                        className="text-right"
                      />
                    </div>
                  )}

                  <Button
                    onClick={addItem}
                    className="w-full bg-[#8B7355] hover:bg-[#6F5C44] text-white"
                  >
                    إضافة الصنف
                  </Button>
                </div>
              )}
            </div>
          </Card>

          {/* Preview Section */}
          <div>
            <Card className="p-8 mb-4">
              <div id="invoice-preview" className="space-y-6" dir="rtl">
                <div className="text-center border-b pb-6">
                  <h2 className="mb-2">الكيان للأثاث والأبواب</h2>
                  <p className="text-neutral-600">فاتورة</p>
                </div>

                {formData.customerName && formData.phoneNumber ? (
                  <div className="space-y-4">
                    <div className="bg-neutral-50 p-6 rounded-lg space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-neutral-600">اسم الزبون</p>
                          <p>{formData.customerName}</p>
                        </div>
                        <div>
                          <p className="text-sm text-neutral-600">رقم الهاتف</p>
                          <p className="text-left">{formData.phoneNumber}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-sm text-neutral-600">التاريخ</p>
                          <p className="text-left">{formData.date}</p>
                        </div>
                      </div>
                    </div>

                    {formData.items.length > 0 && (
                      <>
                        <div>
                          <h3 className="mb-4 pb-2 border-b">الأصناف</h3>
                          <div className="space-y-3">
                            {formData.items.map((item, index) => (
                              <div key={item.id} className="bg-neutral-50 p-4 rounded">
                                <div className="flex justify-between items-start mb-2">
                                  <span className="text-sm text-neutral-600">الصنف {index + 1}</span>
                                  <span className="text-sm bg-[#8B7355] text-white px-2 py-1 rounded">
                                    {item.quantity} قطعة
                                  </span>
                                </div>
                                <p className="mb-2">{item.productType}</p>
                                <div className="text-sm text-neutral-600 space-y-1">
                                  {item.productType === 'مطابخ' ? (
                                    <p>عدد الأمتار: {item.meters} متر</p>
                                  ) : (
                                    <>
                                      <p>الأبعاد: {item.length} × {item.width} سم</p>
                                      <p>المساحة: {calculateArea(item.length, item.width)} م²</p>
                                    </>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="text-center pt-6 border-t">
                          <p className="text-sm text-neutral-500">
                            شكراً لتعاملكم معنا
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12 text-neutral-400">
                    <Calculator size={48} className="mx-auto mb-4" />
                    <p>املأ بيانات العميل والأصناف</p>
                    <p className="text-sm">لعرض معاينة الفاتورة</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Export Buttons */}
            {formData.customerName && formData.phoneNumber && formData.items.length > 0 && (
              <div className="grid grid-cols-2 gap-4" dir="rtl">
                <Button
                  onClick={exportToExcel}
                  variant="outline"
                  className="border-[#8B7355] text-[#8B7355] hover:bg-[#8B7355] hover:text-white"
                >
                  <FileSpreadsheet className="ml-2" size={20} />
                  تصدير Excel
                </Button>
                <Button
                  onClick={downloadPDF}
                  className="bg-[#8B7355] hover:bg-[#6F5C44] text-white"
                >
                  <Download className="ml-2" size={20} />
                  تنزيل PDF
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
