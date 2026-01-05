import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { X } from 'lucide-react';

const AMENITY_OPTIONS = ['Wifi', 'AC', 'TV', 'Sea View', 'Garden Access', 'Breakfast', 'Pool'];

const AddRoomForm = ({ onClose }) => {
    const { addRoom } = useResort();
    const [formData, setFormData] = useState({
        name: '',
        type: 'Standard',
        price: '',
        image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=600',
        amenities: []
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const toggleAmenity = (amenity) => {
        setFormData(prev => {
            const current = prev.amenities;
            if (current.includes(amenity)) {
                return { ...prev, amenities: current.filter(a => a !== amenity) };
            } else {
                return { ...prev, amenities: [...current, amenity] };
            }
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addRoom({
            ...formData,
            price: Number(formData.price)
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
            <div className="glass-panel w-full max-w-md p-6 relative z-10 animate-in fade-in zoom-in duration-200">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                    <X size={20} />
                </button>

                <h2 className="text-2xl font-bold mb-6">Add New Room</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label>Room Name</label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Sunset Suite"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label>Type</label>
                            <select name="type" value={formData.type} onChange={handleChange}>
                                <option value="Standard">Standard</option>
                                <option value="Deluxe">Deluxe</option>
                                <option value="Suite">Suite</option>
                                <option value="Villa">Villa</option>
                            </select>
                        </div>
                        <div>
                            <label>Price ($)</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="100"
                                required
                                min="0"
                            />
                        </div>
                    </div>

                    <div>
                        <label>Image URL</label>
                        <input
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            placeholder="https://..."
                        />
                    </div>

                    <div>
                        <label className="mb-2">Amenities</label>
                        <div className="flex flex-wrap gap-2">
                            {AMENITY_OPTIONS.map(opt => (
                                <button
                                    key={opt}
                                    type="button"
                                    onClick={() => toggleAmenity(opt)}
                                    className={`text-xs px-3 py-1.5 rounded-full border transition-all ${formData.amenities.includes(opt)
                                            ? 'bg-indigo-500 border-indigo-500 text-white'
                                            : 'border-slate-600 text-slate-300 hover:border-slate-400'
                                        }`}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-full mt-4">
                        Create Room
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddRoomForm;
