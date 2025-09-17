import React, { useState, useEffect, useCallback } from 'react';
import { useTranslations } from '../contexts/LanguageContext';
import { generateEmailLink, generateWhatsAppLink } from '../lib/helpers';

const RECRUITMENT_EMAIL = 'info@hutservices.nl';
const RECRUITMENT_PHONE = '31621453625'; // Replace with actual number

const professions = [
    { value: 'bricklayer', labelKey: 'profession_bricklayer' },
    { value: 'painter', labelKey: 'profession_painter' },
    { value: 'carpenter', labelKey: 'profession_carpenter' },
    { value: 'joiner', labelKey: 'profession_joiner' },
    { value: 'rebar_fitter', labelKey: 'profession_rebar_fitter' },
    { value: 'plasterer', labelKey: 'profession_plasterer' },
    { value: 'tiler', labelKey: 'profession_tiler' },
    { value: 'roofer', labelKey: 'profession_roofer' },
    { value: 'scaffolder', labelKey: 'profession_scaffolder' },
    { value: 'plumber', labelKey: 'profession_plumber' },
    { value: 'electrician', labelKey: 'profession_electrician' },
    { value: 'excavator_operator', labelKey: 'profession_excavator_operator' },
    { value: 'general_construction', labelKey: 'profession_general_construction' },
];

const experienceLevels = [
    { value: '<1', labelKey: 'experience_less_than_1' },
    { value: '1-3', labelKey: 'experience_1_3' },
    { value: '3-5', labelKey: 'experience_3_5' },
    { value: '5+', labelKey: 'experience_5_plus' },
];

const toolsByProfession: Record<string, { id: string; labelKey: string }[]> = {
    bricklayer: [
        { id: 'trowel', labelKey: 'tool_trowel' },
        { id: 'brick_hammer', labelKey: 'tool_brick_hammer' },
        { id: 'level', labelKey: 'tool_level' },
        { id: 'tape_measure', labelKey: 'tool_tape_measure' },
        { id: 'jointer', labelKey: 'tool_jointer' },
    ],
    joiner: [
        { id: 'saw', labelKey: 'tool_saw' },
        { id: 'chisel_set', labelKey: 'tool_chisel_set' },
        { id: 'mallet', labelKey: 'tool_mallet' },
        { id: 'plane', labelKey: 'tool_plane' },
        { id: 'square', labelKey: 'tool_square' },
    ],
    rebar_fitter: [
        { id: 'rebar_bender', labelKey: 'tool_rebar_bender' },
        { id: 'rebar_cutter', labelKey: 'tool_rebar_cutter' },
        { id: 'tying_tool', labelKey: 'tool_tying_tool' },
        { id: 'pliers', labelKey: 'tool_pliers' },
    ],
    roofer: [
        { id: 'roofing_hammer', labelKey: 'tool_roofing_hammer' },
        { id: 'utility_knife', labelKey: 'tool_utility_knife' },
        { id: 'caulking_gun', labelKey: 'tool_caulking_gun' },
        { id: 'harness', labelKey: 'tool_harness' },
        { id: 'tape_measure', labelKey: 'tool_tape_measure' },
    ],
    general_construction: [
        { id: 'hammer', labelKey: 'tool_hammer' },
        { id: 'drill', labelKey: 'tool_drill' },
        { id: 'level', labelKey: 'tool_level' },
        { id: 'shovel', labelKey: 'tool_shovel' },
        { id: 'wheelbarrow', labelKey: 'tool_wheelbarrow' },
    ],
    plasterer: [
        { id: 'plastering_trowel', labelKey: 'tool_plastering_trowel' },
        { id: 'trowel', labelKey: 'tool_trowel' },
        { id: 'mixer', labelKey: 'tool_mixer' },
        { id: 'plastering_beads', labelKey: 'tool_plastering_beads' },
        { id: 'float', labelKey: 'tool_float' },
        { id: 'laser_level', labelKey: 'tool_laser_level' },
    ],
    tiler: [
        { id: 'tile_cutter', labelKey: 'tool_tile_cutter' },
        { id: 'notched_trowel', labelKey: 'tool_notched_trowel' },
        { id: 'grout_float', labelKey: 'tool_grout_float' },
        { id: 'level', labelKey: 'tool_level' },
        { id: 'hole_saws', labelKey: 'tool_hole_saws' },
    ],
    carpenter: [
        { id: 'hammer', labelKey: 'tool_hammer' },
        { id: 'saw', labelKey: 'tool_saw' },
        { id: 'drill', labelKey: 'tool_drill' },
        { id: 'tape_measure', labelKey: 'tool_tape_measure' },
        { id: 'level', labelKey: 'tool_level' },
    ],
    painter: [
        { id: 'brushes', labelKey: 'tool_brushes' },
        { id: 'rollers', labelKey: 'tool_rollers' },
        { id: 'paint_tray', labelKey: 'tool_paint_tray' },
        { id: 'scraper', labelKey: 'tool_scraper' },
        { id: 'masking_tape', labelKey: 'tool_masking_tape' },
    ],
    plumber: [
        { id: 'pipe_wrench', labelKey: 'tool_pipe_wrench' },
        { id: 'plunger', labelKey: 'tool_plunger' },
        { id: 'pipe_cutter', labelKey: 'tool_pipe_cutter' },
        { id: 'torch', labelKey: 'tool_torch' },
        { id: 'drain_snake', labelKey: 'tool_drain_snake' },
    ]
};

const initialFormData = {
    name: '',
    email: '',
    phone: '',
    dob: '',
    profession: '',
    experience: '',
    license: false,
    transport: false,
    vca: false,
    ownedTools: [] as string[],
    missingTools: '',
    completionTime: '',
    cv: null as File | null,
};

type FormData = typeof initialFormData;
type FormErrors = Partial<Record<keyof FormData, string>>;

const Spinner: React.FC = () => (
    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


const WorkPage: React.FC = () => {
    const { t } = useTranslations();
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
    const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [submissionType, setSubmissionType] = useState<'whatsapp' | 'email' | null>(null);

    const resetForm = useCallback(() => {
        setFormData(initialFormData);
        setErrors({});
        setTouched({});
        setSubmissionStatus('idle');
        setSubmissionType(null);
    }, []);

    const validateField = useCallback((name: keyof FormData, value: any): string => {
        const requiredFields: (keyof FormData)[] = ['name', 'email', 'phone', 'dob', 'profession', 'experience'];
        if (requiredFields.includes(name) && !value) {
            return t('form_error_required');
        }
        if (name === 'email' && value && !/^\S+@\S+\.\S+$/.test(value)) {
            return t('form_error_email');
        }
        if (name === 'phone' && value && value.replace(/\D/g, '').length < 9) {
            return t('form_error_phone');
        }
        return '';
    }, [t]);

    useEffect(() => {
        // Validate all fields on initial load (or when form changes) if they have been touched
        const newErrors: FormErrors = {};
        Object.keys(formData).forEach(key => {
            const fieldName = key as keyof FormData;
            if (touched[fieldName]) {
                newErrors[fieldName] = validateField(fieldName, formData[fieldName]);
            }
        });
        setErrors(newErrors);
    }, [formData, touched, validateField]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const fieldName = name as keyof FormData;

        if (type === 'checkbox') {
            const { checked } = e.target as HTMLInputElement;
            if (['license', 'transport', 'vca'].includes(fieldName)) {
                setFormData(prev => ({ ...prev, [fieldName]: checked }));
            } else { // Tool checkbox
                const currentTools = formData.ownedTools;
                const newTools = checked ? [...currentTools, value] : currentTools.filter(tool => tool !== value);
                setFormData(prev => ({ ...prev, ownedTools: newTools }));
            }
        } else if (type === 'file') {
            const file = (e.target as HTMLInputElement).files?.[0] || null;
            setFormData(prev => ({ ...prev, cv: file }));
        } else {
            setFormData(prev => ({ ...prev, [fieldName]: value }));
        }
    };
    
    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name } = e.target;
        const fieldName = name as keyof FormData;
        setTouched(prev => ({ ...prev, [fieldName]: true }));
    };

    const buildMessage = () => {
        let msg = `${t('work_page_title')}\n\n`;
        msg += `${t('form_fullname')}: ${formData.name}\n`;
        msg += `${t('form_email')}: ${formData.email}\n`;
        msg += `${t('form_phone')}: ${formData.phone}\n`;
        msg += `${t('form_dob')}: ${formData.dob}\n`;
        
        const professionLabel = professions.find(p => p.value === formData.profession);
        msg += `${t('form_profession')}: ${professionLabel ? t(professionLabel.labelKey) : formData.profession}\n`;
        
        const experienceLabel = experienceLevels.find(e => e.value === formData.experience);
        msg += `${t('form_experience_years')}: ${experienceLabel ? t(experienceLabel.labelKey) : formData.experience}\n`;
        
        msg += `\n--- ${t('work_form_section_declarations')} ---\n`;
        msg += `${t('form_declaration_license')}: ${formData.license ? t('form_partner_yes') : t('form_partner_no')}\n`;
        msg += `${t('form_declaration_transport')}: ${formData.transport ? t('form_partner_yes') : t('form_partner_no')}\n`;
        msg += `${t('form_declaration_vca')}: ${formData.vca ? t('form_partner_yes') : t('form_partner_no')}\n`;

        msg += `\n--- ${t('work_form_section_tools')} ---\n`;
        const toolList = toolsByProfession[formData.profession] || [];
        const ownedToolsLabels = formData.ownedTools.map(toolId => {
            const tool = toolList.find(t => t.id === toolId);
            return tool ? t(tool.labelKey) : toolId;
        }).join(', ');
        msg += `${t('form_tools_owned')}: ${ownedToolsLabels || '-'}\n`;
        msg += `${t('form_tools_missing_desc')}: ${formData.missingTools || '-'}\n`;
        msg += `${t('form_tools_missing_time')}: ${formData.completionTime || '-'}\n`;

        if (formData.cv) {
            msg += `\n--- ${t('work_form_section_cv')} ---\n`;
            msg += `${t('form_cv_attach_info')}\n`;
        }
        
        return msg;
    };
    
    const handleSubmit = (submitAction: 'whatsapp' | 'email') => {
        const requiredFields: (keyof FormData)[] = ['name', 'email', 'phone', 'dob', 'profession', 'experience'];
        const newErrors: FormErrors = {};
        let formIsValid = true;

        requiredFields.forEach(field => {
            const error = validateField(field, formData[field]);
            if (error) {
                newErrors[field] = error;
                formIsValid = false;
            }
        });
        
        setErrors(newErrors);
        setTouched(requiredFields.reduce((acc, field) => ({ ...acc, [field]: true }), {}));

        if (!formIsValid) return;

        setSubmissionStatus('submitting');
        setSubmissionType(submitAction);

        setTimeout(() => {
            try {
                const message = buildMessage();
                if (submitAction === 'whatsapp') {
                    window.open(generateWhatsAppLink(RECRUITMENT_PHONE, message), '_blank');
                } else {
                    window.location.href = generateEmailLink(RECRUITMENT_EMAIL, t('work_page_title'), message);
                }
                setSubmissionStatus('success');
            } catch (error) {
                console.error("Submission failed:", error);
                setSubmissionStatus('error');
            }
        }, 1500);
    };

    const inputClass = "w-full bg-gray-700 border rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-red-500/50 focus:border-red-600 transition";
    const currentTools = toolsByProfession[formData.profession] || [];
    
    const isSubmitting = submissionStatus === 'submitting';

    const renderSubmissionState = () => {
        if (submissionStatus === 'success') {
            return (
              <div className="text-center py-8 fade-in min-h-[400px] flex flex-col justify-center">
                <div className="mx-auto bg-green-500/20 rounded-full h-16 w-16 flex items-center justify-center mb-4">
                  <svg className="h-10 w-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-white">{t('work_submission_success_title')}</h3>
                <p className="mt-2 text-gray-400 max-w-md mx-auto">{submissionType === 'whatsapp' ? t('work_submission_success_message_whatsapp') : t('work_submission_success_message_email')}</p>
                <button type="button" onClick={resetForm} className="mt-6 bg-red-600 text-white font-bold py-2 px-6 rounded-full hover:bg-red-700 transition-transform transform hover:scale-105 duration-300 self-center">{t('work_submission_success_button')}</button>
              </div>
            );
        }
        if (submissionStatus === 'error') {
            return (
              <div className="text-center py-8 fade-in min-h-[400px] flex flex-col justify-center">
                <div className="mx-auto bg-red-500/20 rounded-full h-16 w-16 flex items-center justify-center mb-4">
                  <svg className="h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-white">{t('work_submission_error_title')}</h3>
                <p className="mt-2 text-gray-400">{t('work_submission_error_message')}</p>
                <button type="button" onClick={resetForm} className="mt-6 bg-red-600 text-white font-bold py-2 px-6 rounded-full hover:bg-red-700 transition-transform transform hover:scale-105 duration-300 self-center">{t('work_submission_error_button')}</button>
              </div>
            );
        }
        return null;
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-300">{t('work_page_title')}</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">{t('work_page_subtitle')}</p>
            </div>
            
            <div className="grid lg:grid-cols-5 gap-12 items-start">
                {/* Left Side */}
                <div className="lg:col-span-2">
                    <div className="glowing-border bg-gray-800 p-8 rounded-lg border border-gray-700 transition-shadow duration-300 hover:shadow-xl hover:shadow-green-600/40">
                        <p className="text-red-400 font-semibold">{t('work_why_us_subtitle')}</p>
                        <h2 className="text-2xl font-bold mt-2 mb-4">{t('work_why_us_title')}</h2>
                        <p className="text-gray-400 mb-6">{t('work_why_us_description')}</p>
                        
                        <div className="text-center my-6">
                            <a
                                href="https://ellapersoneelsdiensten.nl/contact/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block bg-red-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-red-700 transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-red-500/30"
                            >
                                {t('work_why_us_cta_button')}
                            </a>
                        </div>

                        <div className="grid grid-cols-2 gap-6 text-center my-8">
                            <div>
                                <p className="text-4xl font-bold text-red-400">{t('work_why_us_stat_1_number')}</p>
                                <p className="text-sm text-gray-400">{t('work_why_us_stat_1_text')}</p>
                            </div>
                            <div>
                                <p className="text-4xl font-bold text-red-400">{t('work_why_us_stat_2_number')}</p>
                                <p className="text-sm text-gray-400">{t('work_why_us_stat_2_text')}</p>
                            </div>
                            <div>
                                <p className="text-4xl font-bold text-red-400">{t('work_why_us_stat_3_number')}</p>
                                <p className="text-sm text-gray-400">{t('work_why_us_stat_3_text')}</p>
                            </div>
                            <div>
                                <p className="text-4xl font-bold text-red-400">{t('work_why_us_stat_4_number')}</p>
                                <p className="text-sm text-gray-400">{t('work_why_us_stat_4_text')}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="lg:col-span-3">
                    <div className="glowing-border bg-gray-800 p-8 rounded-lg transition-shadow duration-300 hover:shadow-xl hover:shadow-green-600/40">
                    {submissionStatus === 'success' || submissionStatus === 'error' ? renderSubmissionState() : (
                        <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
                            {/* Basic Info */}
                            <fieldset className="glowing-border bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 transition-shadow duration-300 hover:shadow-md hover:shadow-green-600/40">
                                <legend className="px-2 text-lg font-semibold text-red-400">{t('work_form_section_basic')}</legend>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                                    {[ 'name', 'email', 'phone', 'dob' ].map(fieldName => (
                                        <div key={fieldName}>
                                            <label htmlFor={fieldName} className="block text-sm font-medium text-gray-300 mb-1">{t(`form_${fieldName}`)}<span className="text-red-400 ms-1">*</span></label>
                                            <input
                                                type={fieldName === 'dob' ? 'date' : (fieldName === 'phone' ? 'tel' : 'text')}
                                                id={fieldName}
                                                name={fieldName}
                                                value={formData[fieldName as keyof FormData] as string}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                className={`${inputClass} ${errors[fieldName as keyof FormData] ? 'border-red-500' : 'border-gray-600'}`}
                                            />
                                            {errors[fieldName as keyof FormData] && <p className="text-red-400 text-xs mt-1">{errors[fieldName as keyof FormData]}</p>}
                                        </div>
                                    ))}
                                </div>
                            </fieldset>

                            {/* Experience */}
                            <fieldset className="glowing-border bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 transition-shadow duration-300 hover:shadow-md hover:shadow-green-600/40">
                                <legend className="px-2 text-lg font-semibold text-red-400">{t('work_form_section_experience')}</legend>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                                    <div>
                                        <label htmlFor="profession" className="block text-sm font-medium text-gray-300 mb-1">{t('form_profession')}<span className="text-red-400 ms-1">*</span></label>
                                        <select id="profession" name="profession" value={formData.profession} onChange={handleChange} onBlur={handleBlur} className={`${inputClass} ${errors.profession ? 'border-red-500' : 'border-gray-600'}`}>
                                            <option value="">{t('form_select_option')}</option>
                                            {professions.map(p => <option key={p.value} value={p.value}>{t(p.labelKey)}</option>)}
                                        </select>
                                        {errors.profession && <p className="text-red-400 text-xs mt-1">{errors.profession}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="experience" className="block text-sm font-medium text-gray-300 mb-1">{t('form_experience_years')}<span className="text-red-400 ms-1">*</span></label>
                                        <select id="experience" name="experience" value={formData.experience} onChange={handleChange} onBlur={handleBlur} className={`${inputClass} ${errors.experience ? 'border-red-500' : 'border-gray-600'}`}>
                                            <option value="">{t('form_experience_years_placeholder')}</option>
                                            {experienceLevels.map(e => <option key={e.value} value={e.value}>{t(e.labelKey)}</option>)}
                                        </select>
                                        {errors.experience && <p className="text-red-400 text-xs mt-1">{errors.experience}</p>}
                                    </div>
                                </div>
                            </fieldset>

                            {/* Declarations */}
                            <fieldset className="glowing-border bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 transition-shadow duration-300 hover:shadow-md hover:shadow-green-600/40">
                                <legend className="px-2 text-lg font-semibold text-red-400">{t('work_form_section_declarations')}</legend>
                                <div className="flex flex-wrap gap-x-6 gap-y-3 mt-4">
                                    <label className="flex items-center space-x-2 text-gray-200 cursor-pointer">
                                        <input type="checkbox" name="license" checked={formData.license} onChange={handleChange} className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-red-600 focus:ring-red-700" />
                                        <span>{t('form_declaration_license')}</span>
                                    </label>
                                    <label className="flex items-center space-x-2 text-gray-200 cursor-pointer">
                                        <input type="checkbox" name="transport" checked={formData.transport} onChange={handleChange} className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-red-600 focus:ring-red-700" />
                                        <span>{t('form_declaration_transport')}</span>
                                    </label>
                                    <label className="flex items-center space-x-2 text-gray-200 cursor-pointer">
                                        <input type="checkbox" name="vca" checked={formData.vca} onChange={handleChange} className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-red-600 focus:ring-red-700" />
                                        <span>{t('form_declaration_vca')}</span>
                                    </label>
                                </div>
                            </fieldset>

                             {/* Tools */}
                             {currentTools.length > 0 && (
                                <fieldset className="glowing-border bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 transition-shadow duration-300 hover:shadow-md hover:shadow-green-600/40">
                                    <legend className="px-2 text-lg font-semibold text-red-400">{t('work_form_section_tools')}</legend>
                                    <div className="mt-4 space-y-4">
                                        <p className="text-sm font-medium text-gray-300">{t('form_tools_owned')}</p>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2">
                                            {currentTools.map(tool => (
                                                <label key={tool.id} className="flex items-center space-x-2 text-gray-200 cursor-pointer">
                                                    <input type="checkbox" name="ownedTools" value={tool.id} checked={formData.ownedTools.includes(tool.id)} onChange={handleChange} className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-red-600 focus:ring-red-700" />
                                                    <span>{t(tool.labelKey)}</span>
                                                </label>
                                            ))}
                                        </div>
                                        <div>
                                            <label htmlFor="missingTools" className="block text-sm font-medium text-gray-300 mb-1">{t('form_tools_missing_desc')}</label>
                                            <textarea id="missingTools" name="missingTools" value={formData.missingTools} onChange={handleChange} onBlur={handleBlur} rows={2} className={`${inputClass} border-gray-600`}></textarea>
                                        </div>
                                        <div>
                                            <label htmlFor="completionTime" className="block text-sm font-medium text-gray-300 mb-1">{t('form_tools_missing_time')}</label>
                                            <input type="text" id="completionTime" name="completionTime" value={formData.completionTime} onChange={handleChange} onBlur={handleBlur} className={`${inputClass} border-gray-600`} />
                                        </div>
                                    </div>
                                </fieldset>
                             )}

                            {/* CV Upload */}
                            <fieldset className="glowing-border bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 transition-shadow duration-300 hover:shadow-md hover:shadow-green-600/40">
                                <legend className="px-2 text-lg font-semibold text-red-400">{t('work_form_section_cv')}</legend>
                                <div className="mt-4">
                                    <label htmlFor="cv" className="block text-sm font-medium text-gray-300 mb-2">{t('form_cv_upload')}</label>
                                    <input type="file" id="cv" name="cv" onChange={handleChange} accept=".pdf,.doc,.docx" className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700"/>
                                    <p className="text-xs text-gray-500 mt-2">{t('form_cv_attach_info')}</p>
                                </div>
                            </fieldset>
                            
                            {/* Submit */}
                            <div className="flex flex-col md:flex-row gap-4 pt-4">
                                <button type="button" onClick={() => handleSubmit('whatsapp')} disabled={isSubmitting} className="flex-1 bg-green-500 text-white font-bold py-3 px-6 rounded-md hover:bg-green-600 transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                                    {isSubmitting && submissionType === 'whatsapp' ? <Spinner /> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.846 6.088l-.272 2.117 2.224-.583z"/></svg>}
                                    <span>{isSubmitting && submissionType === 'whatsapp' ? t('form_submitting') : t('form_send_whatsapp')}</span>
                                </button>
                                <button type="button" onClick={() => handleSubmit('email')} disabled={isSubmitting} className="flex-1 bg-red-500 text-white font-bold py-3 px-6 rounded-md hover:bg-red-600 transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                                     {isSubmitting && submissionType === 'email' ? <Spinner /> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z"/></svg>}
                                     <span>{isSubmitting && submissionType === 'email' ? t('form_submitting') : t('form_send_application')}</span>
                                </button>
                            </div>
                        </form>
                    )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WorkPage;