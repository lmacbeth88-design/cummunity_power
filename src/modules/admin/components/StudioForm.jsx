import { useState, useEffect, useRef } from 'react';
import Modal from '../../../components/ui/Modal';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { AVAILABLE_DISCIPLINES, CDMX_ALCALDIAS } from '../data/mockStudios';

/**
 * Formulario para agregar o editar un estudio socio.
 * Incluye selector de logotipo desde el dispositivo.
 */
export default function StudioForm({ open, onClose, onSave, studio = null }) {
  const isEditing = !!studio;
  const logoInputRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    city: '',
    address: '',
    phone: '',
    email: '',
    responsibleName: '',
    responsibleEmail: '',
    disciplines: [],
    schedule: '',
    featured: false,
  });

  const [logoPreview, setLogoPreview] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (studio) {
      setForm({
        name: studio.name || '',
        city: studio.city || '',
        address: studio.address || '',
        phone: studio.phone || '',
        email: studio.email || '',
        responsibleName: studio.responsibleName || '',
        responsibleEmail: studio.responsibleEmail || '',
        disciplines: studio.disciplines || [],
        schedule: studio.schedule || '',
        featured: studio.featured || false,
      });
      setLogoPreview(studio.logo || null);
    } else {
      setForm({
        name: '',
        city: '',
        address: '',
        phone: '',
        email: '',
        responsibleName: '',
        responsibleEmail: '',
        disciplines: [],
        schedule: '',
        featured: false,
      });
      setLogoPreview(null);
    }
    setErrors({});
  }, [studio, open]);

  const handleChange = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const toggleDiscipline = (discipline) => {
    setForm((prev) => ({
      ...prev,
      disciplines: prev.disciplines.includes(discipline)
        ? prev.disciplines.filter((d) => d !== discipline)
        : [...prev.disciplines, discipline],
    }));
  };

  const handleLogoSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setLogoPreview(null);
    if (logoInputRef.current) logoInputRef.current.value = '';
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Nombre requerido';
    if (!form.email.trim()) newErrors.email = 'Email requerido';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email inválido';
    if (!form.responsibleName.trim()) newErrors.responsibleName = 'Responsable requerido';
    if (form.disciplines.length === 0) newErrors.disciplines = 'Selecciona al menos una disciplina';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSave({ ...form, logo: logoPreview });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar Estudio' : 'Agregar Nuevo Estudio'}
      confirmLabel={isEditing ? 'Guardar Cambios' : 'Agregar Estudio'}
      confirmVariant="primary"
      onConfirm={handleSubmit}
    >
      <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
        {/* === Logotipo del estudio === */}
        <div>
          <label className="block text-xs font-medium text-[#A1A1AA] mb-2">
            Logotipo / Imagen de marca
          </label>
          <div className="flex items-center gap-4">
            {/* Preview del logo */}
            <div
              onClick={() => logoInputRef.current?.click()}
              className="w-20 h-20 rounded-xl bg-[#12111D] border-2 border-dashed border-white/10 hover:border-purple-500/40 flex items-center justify-center overflow-hidden cursor-pointer transition-colors"
            >
              {logoPreview ? (
                <img src={logoPreview} alt="Logo" className="w-full h-full object-cover rounded-xl" />
              ) : (
                <div className="flex flex-col items-center text-[#A1A1AA]">
                  <span className="text-xl">🖼️</span>
                  <span className="text-[8px] mt-0.5">Click para subir</span>
                </div>
              )}
            </div>

            <div className="flex-1 space-y-1.5">
              <button
                type="button"
                onClick={() => logoInputRef.current?.click()}
                className="text-xs text-purple-400 hover:text-purple-300 underline transition-colors"
              >
                Seleccionar imagen del dispositivo
              </button>
              {logoPreview && (
                <button
                  type="button"
                  onClick={handleRemoveLogo}
                  className="block text-[10px] text-[#FF2A85] hover:text-[#FF2A85]/80 transition-colors"
                >
                  Quitar logotipo
                </button>
              )}
              <p className="text-[9px] text-[#A1A1AA]">PNG, JPG o SVG. Recomendado: 200×200px</p>
            </div>

            <input
              ref={logoInputRef}
              type="file"
              accept="image/*"
              onChange={handleLogoSelect}
              className="hidden"
            />
          </div>
        </div>

        {/* Nombre */}
        <Input
          label="Nombre del Estudio"
          value={form.name}
          onChange={handleChange('name')}
          placeholder="Ej: Community Power Centro"
          error={errors.name}
        />

        {/* Alcaldía */}
        <Select
          label="Alcaldía / Ciudad (opcional)"
          value={form.city}
          onChange={handleChange('city')}
          options={[{ value: '', label: 'Seleccionar alcaldía' }, ...CDMX_ALCALDIAS.map((c) => ({ value: c, label: c }))]}
        />
        {errors.city && <p className="text-[10px] text-[#FF2A85] -mt-3">{errors.city}</p>}

        {/* Dirección */}
        <Input
          label="Dirección"
          value={form.address}
          onChange={handleChange('address')}
          placeholder="Av. Ejemplo 123, Local 1"
        />

        {/* Email */}
        <Input
          label="Email del Estudio"
          type="email"
          value={form.email}
          onChange={handleChange('email')}
          placeholder="contacto@estudio.mx"
          error={errors.email}
        />

        {/* Teléfono */}
        <Input
          label="Teléfono"
          value={form.phone}
          onChange={handleChange('phone')}
          placeholder="+52 55 1234 5678"
        />

        {/* Responsable */}
        <Input
          label="Nombre del Responsable"
          value={form.responsibleName}
          onChange={handleChange('responsibleName')}
          placeholder="Nombre y apellido"
          error={errors.responsibleName}
        />

        {/* Email Responsable */}
        <Input
          label="Email del Responsable"
          type="email"
          value={form.responsibleEmail}
          onChange={handleChange('responsibleEmail')}
          placeholder="responsable@email.mx"
        />

        {/* Horario */}
        <Input
          label="Horario de Atención"
          value={form.schedule}
          onChange={handleChange('schedule')}
          placeholder="Lun-Vie 9:00-21:00, Sáb 10:00-14:00"
        />

        {/* Disciplinas */}
        <div>
          <label className="block text-xs font-medium text-[#A1A1AA] mb-2">
            Disciplinas *
          </label>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_DISCIPLINES.map((disc) => (
              <button
                key={disc}
                type="button"
                onClick={() => toggleDiscipline(disc)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  form.disciplines.includes(disc)
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40'
                    : 'bg-white/5 text-[#A1A1AA] border border-white/10 hover:border-white/20'
                }`}
              >
                {disc}
              </button>
            ))}
          </div>
          {errors.disciplines && (
            <p className="text-[10px] text-[#FF2A85] mt-1">{errors.disciplines}</p>
          )}
        </div>

        {/* Destacado */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
            className="w-4 h-4 rounded border-white/20 bg-white/5 text-purple-500 focus:ring-purple-500/30"
          />
          <span className="text-xs text-[#A1A1AA]">Destacado en el dashboard público</span>
        </label>
      </div>
    </Modal>
  );
}
