import React, { useState, useEffect, useCallback } from 'react';
import { useTranslations } from '../contexts/LanguageContext';
import { ServiceFormType } from '../types';
import { generateWhatsAppLink, generateEmailLink } from '../lib/helpers';

interface ContactFormProps {
  formType: ServiceFormType;
}

const ACCOUNTANT_PHONE = '31621453625'; // Replace with actual phone number
const ACCOUNTANT_EMAIL = 'info@hutservices.nl'; // Replace with actual email

// FIX: Added fields required for the ExpressPost service form.
const initialFormData = {
    name: '',
    email: '',
    phone: '',
    company: '',
    legalForm: '',
    kvk: '',
    btw: '',
    bsn: '',
    rsin: '',
    payrollTaxNumber: '',
    invoices: '',
    employees: '',
    year: new Date().getFullYear().toString(),
    filingPeriod: '',
    financingType: [] as string[],
    annualIncome: '',
    hasPartner: '',
    appointmentDate: '',
    appointmentTime: '',
    message: '',
    documentType: '',
    institutionName: '',
    caseNumber: '',
    deliveryAddress: '',
};

type FormData = typeof initialFormData;

interface FormField {
  name: keyof FormData;
  labelKey: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'textarea' | 'select' | 'checkbox-group' | 'radio-group' | 'date' | 'time';
  placeholderKey?: string;
  tooltipKey?: string;
  required?: boolean;
  pattern?: RegExp;
  patternErrorKey?: string;
  options?: { value: string; labelKey: string }[];
  condition?: (formData: FormData) => boolean;
  gridClass?: string;
}

const appointmentFields: FormField[] = [
    { name: 'appointmentDate', labelKey: 'form_appointment_date', type: 'date', gridClass: 'md:col-span-1' },
    { name: 'appointmentTime', labelKey: 'form_appointment_time', type: 'time', gridClass: 'md:col-span-1' },
];


const formConfig: Record<ServiceFormType, FormField[]> = {
    [ServiceFormType.Callback]: [
      { name: 'name', labelKey: 'form_fullname', type: 'text', required: true, gridClass: 'md:col-span-1' },
      { name: 'phone', labelKey: 'form_phone', type: 'tel', required: true, gridClass: 'md:col-span-1' },
      { name: 'email', labelKey: 'form_email', type: 'email', required: true, gridClass: 'md:col-span-2' },
      ...appointmentFields,
    ],
    [ServiceFormType.Registration]: [
      { name: 'name', labelKey: 'form_fullname', type: 'text', required: true },
      { name: 'phone', labelKey: 'form_phone', type: 'tel', required: true },
      { name: 'email', labelKey: 'form_email', type: 'email', required: true, gridClass: 'md:col-span-2' },
      { name: 'legalForm', labelKey: 'form_legal_form', type: 'select', required: true, options: [{value: 'zzp', labelKey: 'form_legal_form_zzp'}, {value: 'bv', labelKey: 'form_legal_form_bv'}], gridClass: 'md:col-span-2' },
      { name: 'bsn', labelKey: 'form_bsn', type: 'text', placeholderKey: 'form_bsn_placeholder', tooltipKey: 'form_tooltip_bsn', required: true, pattern: /^\d{9}$/, patternErrorKey: 'form_error_bsn', condition: (data) => data.legalForm === 'zzp', gridClass: 'md:col-span-2' },
      { name: 'rsin', labelKey: 'form_rsin', type: 'text', placeholderKey: 'form_rsin_placeholder', tooltipKey: 'form_tooltip_rsin', required: true, pattern: /^\d{9}$/, patternErrorKey: 'form_error_rsin', condition: (data) => data.legalForm === 'bv', gridClass: 'md:col-span-2' },
       ...appointmentFields,
    ],
    [ServiceFormType.Administration]: [
      { name: 'name', labelKey: 'form_fullname', type: 'text', required: true },
      { name: 'phone', labelKey: 'form_phone', type: 'tel', required: true },
      { name: 'email', labelKey: 'form_email', type: 'email', required: true, gridClass: 'md:col-span-2' },
      { name: 'company', labelKey: 'form_company', type: 'text', required: true, gridClass: 'md:col-span-2' },
      { name: 'kvk', labelKey: 'form_kvk', type: 'text', placeholderKey: 'form_kvk_placeholder', tooltipKey: 'form_tooltip_kvk', required: true, pattern: /^\d{8}$/, patternErrorKey: 'form_error_kvk' },
      { name: 'btw', labelKey: 'form_btw', type: 'text', placeholderKey: 'form_btw_placeholder', tooltipKey: 'form_tooltip_btw', required: true, pattern: /^NL\d{9}B\d{2}$/i, patternErrorKey: 'form_error_btw' },
      { name: 'invoices', labelKey: 'form_invoices_count', type: 'number', gridClass: 'md:col-span-2' },
       ...appointmentFields,
    ],
    [ServiceFormType.VAT]: [
      { name: 'name', labelKey: 'form_fullname', type: 'text', required: true },
      { name: 'phone', labelKey: 'form_phone', type: 'tel', required: true },
      { name: 'email', labelKey: 'form_email', type: 'email', required: true, gridClass: 'md:col-span-2' },
      { name: 'company', labelKey: 'form_company', type: 'text', required: true, gridClass: 'md:col-span-2' },
      { name: 'btw', labelKey: 'form_btw', type: 'text', placeholderKey: 'form_btw_placeholder', tooltipKey: 'form_tooltip_btw', required: true, pattern: /^NL\d{9}B\d{2}$/i, patternErrorKey: 'form_error_btw', gridClass: 'md:col-span-2' },
      { name: 'year', labelKey: 'form_fiscal_year', type: 'number', required: true },
      { name: 'filingPeriod', labelKey: 'form_filing_period', type: 'select', required: true, options: [{value: 'monthly', labelKey: 'form_filing_period_monthly'}, {value: 'quarterly', labelKey: 'form_filing_period_quarterly'}] },
       ...appointmentFields,
    ],
    [ServiceFormType.Annual]: [
      { name: 'name', labelKey: 'form_fullname', type: 'text', required: true },
      { name: 'phone', labelKey: 'form_phone', type: 'tel', required: true },
      { name: 'email', labelKey: 'form_email', type: 'email', required: true, gridClass: 'md:col-span-2' },
      { name: 'company', labelKey: 'form_company', type: 'text', required: true, gridClass: 'md:col-span-2' },
      { name: 'kvk', labelKey: 'form_kvk', type: 'text', placeholderKey: 'form_kvk_placeholder', tooltipKey: 'form_tooltip_kvk', pattern: /^\d{8}$/, patternErrorKey: 'form_error_kvk' },
      { name: 'bsn', labelKey: 'form_bsn', type: 'text', placeholderKey: 'form_bsn_placeholder', tooltipKey: 'form_tooltip_bsn', pattern: /^\d{9}$/, patternErrorKey: 'form_error_bsn' },
      { name: 'rsin', labelKey: 'form_rsin', type: 'text', placeholderKey: 'form_rsin_placeholder', tooltipKey: 'form_tooltip_rsin', pattern: /^\d{9}$/, patternErrorKey: 'form_error_rsin' },
      { name: 'year', labelKey: 'form_fiscal_year', type: 'number', required: true },
       ...appointmentFields,
    ],
    [ServiceFormType.Payroll]: [
       { name: 'name', labelKey: 'form_fullname', type: 'text', required: true },
       { name: 'phone', labelKey: 'form_phone', type: 'tel', required: true },
       { name: 'email', labelKey: 'form_email', type: 'email', required: true, gridClass: 'md:col-span-2' },
       { name: 'company', labelKey: 'form_company', type: 'text', required: true, gridClass: 'md:col-span-2' },
       { name: 'kvk', labelKey: 'form_kvk', type: 'text', placeholderKey: 'form_kvk_placeholder', tooltipKey: 'form_tooltip_kvk', required: true, pattern: /^\d{8}$/, patternErrorKey: 'form_error_kvk' },
       { name: 'payrollTaxNumber', labelKey: 'form_payroll_tax_number', type: 'text', placeholderKey: 'form_payroll_tax_number_placeholder', tooltipKey: 'form_tooltip_payroll_tax_number', required: true },
       { name: 'employees', labelKey: 'form_employees_count', type: 'number', required: true, gridClass: 'md:col-span-2' },
       ...appointmentFields,
    ],
    [ServiceFormType.Consultation]: [
       { name: 'name', labelKey: 'form_fullname', type: 'text', required: true },
       { name: 'phone', labelKey: 'form_phone', type: 'tel', required: true },
       { name: 'email', labelKey: 'form_email', type: 'email', required: true, gridClass: 'md:col-span-2' },
       { name: 'company', labelKey: 'form_company', gridClass: 'md:col-span-2' },
       ...appointmentFields,
    ],
    [ServiceFormType.Audit]: [
       { name: 'name', labelKey: 'form_fullname', type: 'text', required: true },
       { name: 'phone', labelKey: 'form_phone', type: 'tel', required: true },
       { name: 'email', labelKey: 'form_email', type: 'email', required: true, gridClass: 'md:col-span-2' },
       { name: 'company', labelKey: 'form_company', gridClass: 'md:col-span-2' },
       ...appointmentFields,
    ],
    [ServiceFormType.Financing]: [
      { name: 'name', labelKey: 'form_fullname', type: 'text', required: true },
      { name: 'email', labelKey: 'form_email', type: 'email', required: true },
      { name: 'phone', labelKey: 'form_phone', type: 'tel', required: true },
      { name: 'company', labelKey: 'form_company' },
      { name: 'financingType', labelKey: 'form_financing_type', type: 'checkbox-group', required: true, gridClass: 'md:col-span-2', options: [
        { value: 'zorgtoeslag', labelKey: 'form_financing_type_zorg' },
        { value: 'huurtoeslag', labelKey: 'form_financing_type_huur' },
        { value: 'kinderopvangtoeslag', labelKey: 'form_financing_type_kinderopvang' },
        { value: 'kindgebonden_budget', labelKey: 'form_financing_type_kindgebonden' }
      ]},
      { name: 'bsn', labelKey: 'form_bsn', type: 'text', placeholderKey: 'form_bsn_placeholder', required: true, pattern: /^\d{9}$/, patternErrorKey: 'form_error_bsn' },
      { name: 'annualIncome', labelKey: 'form_annual_income', type: 'number', placeholderKey: 'form_annual_income_placeholder', required: true },
      { name: 'hasPartner', labelKey: 'form_has_partner', type: 'radio-group', required: true, gridClass: 'md:col-span-2', options: [
        { value: 'yes', labelKey: 'form_partner_yes' },
        { value: 'no', labelKey: 'form_partner_no' }
      ]},
      ...appointmentFields,
      { name: 'message', labelKey: 'form_additional_info', type: 'textarea', gridClass: 'md:col-span-2' }
    ],
    // FIX: Added form configuration for the Express Post service to resolve missing property error.
    [ServiceFormType.ExpressPost]: [
      { name: 'name', labelKey: 'form_fullname', type: 'text', required: true, gridClass: 'md:col-span-1' },
      { name: 'phone', labelKey: 'form_phone', type: 'tel', required: true, gridClass: 'md:col-span-1' },
      { name: 'email', labelKey: 'form_email', type: 'email', required: true, gridClass: 'md:col-span-2' },
      { name: 'documentType', labelKey: 'form_document_type', type: 'text', placeholderKey: 'form_document_type_placeholder', required: true, gridClass: 'md:col-span-2' },
      { name: 'institutionName', labelKey: 'form_institution_name', type: 'text', placeholderKey: 'form_institution_name_placeholder', required: true, gridClass: 'md:col-span-2' },
      { name: 'caseNumber', labelKey: 'form_case_number', type: 'text', gridClass: 'md:col-span-2' },
      { name: 'message', labelKey: 'form_urgency_details', type: 'textarea', placeholderKey: 'form_urgency_details_placeholder', required: true, gridClass: 'md:col-span-2' },
      { name: 'deliveryAddress', labelKey: 'form_delivery_address', type: 'text', gridClass: 'md:col-span-2' },
    ],
};

const Tooltip: React.FC<{ text: string; id: string }> = ({ text, id }) => (
    <div className="group relative flex items-center ms-2">
        <button type="button" className="p-0.5 appearance-none focus:outline-none focus:ring-2 focus:ring-red-600 rounded-full" aria-describedby={id}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </button>
        <div 
            id={id} 
            role="tooltip" 
            className="absolute bottom-full mb-2 w-64 bg-gray-900 border border-red-500/50 text-white text-xs rounded-lg py-2 px-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none z-10 shadow-lg"
        >
            {text}
        </div>
    </div>
);

const Spinner: React.FC = () => (
    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


const ContactForm: React.FC<ContactFormProps> = ({ formType }) => {
  const { t } = useTranslations();
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submissionType, setSubmissionType] = useState<'whatsapp' | 'email' | null>(null);
  
  const validateField = useCallback((name: keyof FormData, value: any) => {
    const fieldConfig = formConfig[formType].find(f => f.name === name);
    if (!fieldConfig) return '';
    
    if (fieldConfig.type === 'checkbox-group') {
        if (fieldConfig.required && (!value || value.length === 0)) {
            return t('form_error_required');
        }
    } else {
        if (fieldConfig.required && !String(value).trim()) {
            return t('form_error_required');
        }
    }

    if (fieldConfig.name === 'email' && value && !/^\S+@\S+\.\S+$/.test(value)) {
        return t('form_error_email');
    }
    
    if (fieldConfig.name === 'phone' && value && value.replace(/\D/g, '').length < 9) {
        return t('form_error_phone');
    }

    if (fieldConfig.pattern && value && !fieldConfig.pattern.test(value)) {
        return t(fieldConfig.patternErrorKey || 'form_error_generic');
    }
    
    return '';
  }, [formType, t]);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
    setTouched({});
    setSubmissionStatus('idle');
    setSubmissionType(null);
  }, []);

  useEffect(() => {
    resetForm();
  }, [formType, resetForm]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const fieldName = name as keyof FormData;

    let finalValue;
    if (type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        const currentArray = (formData[fieldName as 'financingType'] || []) as string[];
        if (checked) {
            finalValue = [...currentArray, value];
        } else {
            finalValue = currentArray.filter(item => item !== value);
        }
    } else {
        switch (fieldName) {
            case 'kvk':
            case 'bsn':
            case 'rsin':
                const maxLength = fieldName === 'kvk' ? 8 : 9;
                finalValue = value.replace(/\D/g, '').substring(0, maxLength);
                break;
            case 'btw':
                let cleanBtw = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
                if (cleanBtw.startsWith('NL')) {
                    cleanBtw = cleanBtw.substring(2);
                }
                const btwDigits = cleanBtw.replace(/\D/g, '');
                const btwChars = cleanBtw.replace(/[0-9]/g, '');
                
                let formattedBtw = 'NL';
                formattedBtw += btwDigits.substring(0, 9);
                if (btwChars.includes('B') || btwDigits.length > 9) {
                    formattedBtw += 'B';
                    formattedBtw += btwDigits.substring(9, 11);
                }
                finalValue = formattedBtw;
                break;
            case 'phone':
                 finalValue = value.replace(/[^\d\s()+-]/g, '').substring(0, 20);
                 break;
            default:
                finalValue = value;
        }
    }

    setFormData(prev => ({ ...prev, [fieldName]: finalValue }));
    if (touched[fieldName]) {
        const error = validateField(fieldName, finalValue);
        setErrors(prev => ({ ...prev, [fieldName]: error }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name } = e.target;
    const fieldName = name as keyof FormData;
    const value = formData[fieldName];
    setTouched(prev => ({ ...prev, [fieldName]: true }));
    const error = validateField(fieldName, value);
    setErrors(prev => ({ ...prev, [fieldName]: error }));
  };

  const validateForm = (): boolean => {
      const newErrors: Partial<Record<keyof FormData, string>> = {};
      const currentFields = formConfig[formType].filter(field => !field.condition || field.condition(formData));

      currentFields.forEach(field => {
          const error = validateField(field.name, formData[field.name]);
          if (error) {
              newErrors[field.name] = error;
          }
      });
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
  };
  
  const buildMessage = () => {
      let msg = `${t('form_service_cat')}: ${t(formType)}\n\n`;
      const currentFields = formConfig[formType].filter(field => !field.condition || field.condition(formData));

      currentFields.forEach(field => {
          const value = formData[field.name];
          if(value && (typeof value !== 'object' || (Array.isArray(value) && value.length > 0))) {
                if (field.name === 'appointmentDate' || field.name === 'appointmentTime') return; // Skip appointment fields here

              let displayValue: string | string[] = value;
              if (field.type === 'select' && field.options) {
                  const selectedOption = field.options.find(opt => opt.value === value);
                  displayValue = selectedOption ? t(selectedOption.labelKey) : value as string;
              } else if (field.type === 'radio-group' && field.options) {
                  const selectedOption = field.options.find(opt => opt.value === value);
                  displayValue = selectedOption ? t(selectedOption.labelKey) : value as string;
              } else if (field.type === 'checkbox-group' && field.options) {
                  const selectedLabels = (value as string[]).map(val => {
                      const option = field.options?.find(opt => opt.value === val);
                      return option ? t(option.labelKey) : val;
                  });
                  displayValue = selectedLabels.join(', ');
              }
              msg += `${t(field.labelKey)}: ${displayValue}\n`;
          }
      });
      
      if (formData.appointmentDate && formData.appointmentTime) {
        msg += `\n${t('form_appointment_request')}: ${formData.appointmentDate} ${t('form_appointment_at')} ${formData.appointmentTime}\n`;
      }

      // Special handling for the message field because its key is dynamic in the new form
      if (formData.message) {
          const messageField = currentFields.find(f => f.name === 'message');
          const messageLabelKey = messageField?.labelKey || 'form_message';
          msg += `\n${t(messageLabelKey)}:\n${formData.message}\n`;
      }
      return msg;
  };
  
  const handleSubmit = (submitAction: 'whatsapp' | 'email') => {
    if (!validateForm()) return;

    setSubmissionStatus('submitting');
    setSubmissionType(submitAction);

    // Simulate network delay
    setTimeout(() => {
      try {
        const message = buildMessage();

        if (submitAction === 'whatsapp') {
          window.open(generateWhatsAppLink(ACCOUNTANT_PHONE, message), '_blank');
        } else {
          window.location.href = generateEmailLink(ACCOUNTANT_EMAIL, `${t('form_service_cat')}: ${t(formType)}`, message);
        }
        setSubmissionStatus('success');
      } catch (error) {
          console.error("Submission failed:", error);
          setSubmissionStatus('error');
      }
    }, 1500);
  };
  
  const inputClass = "w-full bg-gray-700 border rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-red-500/50 focus:border-red-600 transition";
  
  const renderField = (field: FormField) => {
    const { name, labelKey, type = 'text', placeholderKey, tooltipKey, required, gridClass } = field;
    const error = errors[name];
    const commonProps = {
      id: name,
      name,
      value: formData[name as keyof FormData] as string,
      onChange: handleChange,
      onBlur: handleBlur,
      className: `${inputClass} ${error ? 'border-red-500 ring-2 ring-red-500/30 pr-10' : 'border-gray-600'}`,
      placeholder: placeholderKey ? t(placeholderKey) : '',
    };
    
    let fieldContent;

    switch (type) {
        case 'textarea':
            fieldContent = <textarea {...commonProps} rows={4}></textarea>;
            break;
        case 'select':
            fieldContent = (
                <select {...commonProps}>
                    <option value="">{t('form_select_option')}</option>
                    {field.options?.map(opt => (
                        <option key={opt.value} value={opt.value}>{t(opt.labelKey)}</option>
                    ))}
                </select>
            );
            break;
        case 'checkbox-group':
            fieldContent = (
                <div className="flex flex-wrap gap-x-6 gap-y-3 mt-2">
                    {field.options?.map(opt => (
                        <label key={opt.value} className="flex items-center space-x-2 text-gray-200 cursor-pointer">
                            <input
                                type="checkbox"
                                name={name}
                                value={opt.value}
                                checked={(formData[name] as string[]).includes(opt.value)}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-red-600 focus:ring-red-700"
                            />
                            <span>{t(opt.labelKey)}</span>
                        </label>
                    ))}
                </div>
            );
            break;
        case 'radio-group':
            fieldContent = (
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-2">
                    {field.options?.map(opt => (
                        <label key={opt.value} className="flex items-center space-x-2 text-gray-200 cursor-pointer">
                            <input
                                type="radio"
                                name={name}
                                value={opt.value}
                                checked={formData[name] === opt.value}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className="h-4 w-4 bg-gray-700 border-gray-600 text-red-600 focus:ring-red-700"
                            />
                            <span>{t(opt.labelKey)}</span>
                        </label>
                    ))}
                </div>
            );
            break;
        default:
            fieldContent = <input type={type} {...commonProps} />;
            break;
    }

    const hasWrapper = type !== 'checkbox-group' && type !== 'radio-group';

    return (
        <div key={name} className={gridClass || 'md:col-span-1'}>
            <label htmlFor={name} className="flex items-center text-sm font-medium text-gray-300 mb-1">
                {t(labelKey)}{required && <span className="text-red-400 ms-1">*</span>}
                {tooltipKey && <Tooltip text={t(tooltipKey)} id={`${name}-tooltip`} />}
            </label>
            {hasWrapper ? (
                <div className="relative">
                    {fieldContent}
                    {error && (
                         <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                        </div>
                    )}
                </div>
            ) : fieldContent}
            {error && 
                <div className="flex items-center text-red-400 text-xs mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <p>{error}</p>
                </div>
            }
        </div>
    );
  }

  if (submissionStatus === 'success') {
    return (
      <div className="text-center py-8 fade-in min-h-[400px] flex flex-col justify-center">
        <div className="mx-auto bg-green-500/20 rounded-full h-16 w-16 flex items-center justify-center mb-4">
          <svg className="h-10 w-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white">{t('form_submission_success_title')}</h3>
        <p className="mt-2 text-gray-400 max-w-md mx-auto">
          {submissionType === 'whatsapp' ? t('form_submission_success_message_whatsapp') : t('form_submission_success_message_email')}
        </p>
        <button type="button" onClick={resetForm} className="mt-6 bg-red-600 text-white font-bold py-2 px-6 rounded-full hover:bg-red-700 transition-transform transform hover:scale-105 duration-300 self-center">
          {t('form_submission_success_button')}
        </button>
      </div>
    );
  }

  if (submissionStatus === 'error') {
    return (
      <div className="text-center py-8 fade-in min-h-[400px] flex flex-col justify-center">
        <div className="mx-auto bg-red-500/20 rounded-full h-16 w-16 flex items-center justify-center mb-4">
          <svg className="h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white">{t('form_submission_error_title')}</h3>
        <p className="mt-2 text-gray-400">{t('form_submission_error_message')}</p>
        <button type="button" onClick={resetForm} className="mt-6 bg-red-600 text-white font-bold py-2 px-6 rounded-full hover:bg-red-700 transition-transform transform hover:scale-105 duration-300 self-center">
          {t('form_submission_error_button')}
        </button>
      </div>
    );
  }

  const currentFields = formConfig[formType].filter(field => !field.condition || field.condition(formData));
  const isSubmitting = submissionStatus === 'submitting';

  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
        <h3 className="text-2xl font-bold text-red-400">{`${t('form_prefix')}: ${t(formType)}`}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          {currentFields.map(renderField)}
        </div>

        <div className="flex flex-col md:flex-row gap-4 pt-4">
            <button type="button" onClick={() => handleSubmit('whatsapp')} disabled={isSubmitting} className="flex-1 bg-green-500 text-white font-bold py-3 px-6 rounded-md hover:bg-green-600 transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting && submissionType === 'whatsapp' ? <Spinner /> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.846 6.088l-.272 2.117 2.224-.583z"/></svg>}
                <span>{isSubmitting && submissionType === 'whatsapp' ? t('form_submitting') : t('form_send_whatsapp')}</span>
            </button>
            <button type="button" onClick={() => handleSubmit('email')} disabled={isSubmitting} className="flex-1 bg-red-500 text-white font-bold py-3 px-6 rounded-md hover:bg-red-600 transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                 {isSubmitting && submissionType === 'email' ? <Spinner /> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z"/></svg>}
                 <span>{isSubmitting && submissionType === 'email' ? t('form_submitting') : t('form_send_email')}</span>
            </button>
        </div>
    </form>
  );
};

const ContactFormSelector: React.FC<{activeForm: ServiceFormType}> = ({ activeForm }) => {
    return <ContactForm key={activeForm} formType={activeForm} />;
};

export default ContactFormSelector;