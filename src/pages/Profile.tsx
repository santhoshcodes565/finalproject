import React, { useState } from 'react';
import { User, MapPin, Mail, Phone, Camera, Shield, Bell, ChevronRight, Save, X, Edit2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Santhosh Kumar',
    email: 'santhosh@example.com',
    phone: '+91 98765 43210',
    address: 'Bangalore, Karnataka',
    bio: 'Groceries enthusiast and premium member since 2024.',
  });

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, you'd call an API here
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[3rem] soft-shadow overflow-hidden"
      >
        {/* Header/Cover */}
        <div className="h-48 bg-brand-primary relative">
          <div className="absolute -bottom-16 left-12">
            <div className="relative">
              <img 
                src="https://i.pravatar.cc/150?u=me" 
                className="w-32 h-32 rounded-[2.5rem] border-8 border-white object-cover shadow-lg" 
                alt="Profile" 
                referrerPolicy="no-referrer" 
              />
              <button className="absolute bottom-2 right-2 w-10 h-10 bg-brand-accent rounded-2xl flex items-center justify-center text-brand-primary border-4 border-white hover:scale-110 transition-transform shadow-lg">
                <Camera size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-20 pb-12 px-12">
          <div className="flex justify-between items-start mb-12">
            <div>
              {isEditing ? (
                <input 
                  type="text" 
                  value={profileData.name}
                  onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  className="text-4xl font-serif font-bold text-brand-primary bg-brand-bg px-4 py-2 rounded-2xl outline-none focus:ring-2 focus:ring-brand-accent/20 w-full"
                />
              ) : (
                <h1 className="text-4xl font-serif font-bold text-brand-primary">{profileData.name}</h1>
              )}
              <p className="text-brand-primary/40 font-bold text-xs uppercase tracking-widest mt-2">Premium Member since 2024</p>
            </div>
            <div className="flex gap-4">
              {isEditing ? (
                <>
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="p-3 bg-brand-bg text-brand-primary rounded-2xl hover:bg-brand-coral hover:text-white transition-all"
                  >
                    <X size={20} />
                  </button>
                  <button 
                    onClick={handleSave}
                    className="flex items-center gap-2 px-8 py-3 bg-brand-primary text-white rounded-full font-bold hover:bg-brand-accent hover:text-brand-primary transition-all shadow-lg shadow-brand-primary/10"
                  >
                    <Save size={18} />
                    <span>Save</span>
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 px-8 py-3 bg-brand-bg text-brand-primary rounded-full font-bold hover:bg-brand-primary hover:text-white transition-all"
                >
                  <Edit2 size={18} />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-brand-bg pb-4">
                <h3 className="text-xl font-serif font-bold text-brand-primary">Personal Details</h3>
                {!isEditing && <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest">Verified</span>}
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest ml-4">
                    <Mail size={12} />
                    <span>Email Address</span>
                  </div>
                  {isEditing ? (
                    <input 
                      type="email" 
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 font-bold text-brand-primary"
                    />
                  ) : (
                    <div className="px-6 py-4 bg-brand-bg rounded-2xl font-bold text-brand-primary">
                      {profileData.email}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest ml-4">
                    <Phone size={12} />
                    <span>Phone Number</span>
                  </div>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 font-bold text-brand-primary"
                    />
                  ) : (
                    <div className="px-6 py-4 bg-brand-bg rounded-2xl font-bold text-brand-primary">
                      {profileData.phone}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest ml-4">
                    <MapPin size={12} />
                    <span>Default Address</span>
                  </div>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={profileData.address}
                      onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                      className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 font-bold text-brand-primary"
                    />
                  ) : (
                    <div className="px-6 py-4 bg-brand-bg rounded-2xl font-bold text-brand-primary">
                      {profileData.address}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-xl font-serif font-bold text-brand-primary border-b border-brand-bg pb-4">Account Settings</h3>
              <div className="space-y-3">
                {[
                  { icon: <Shield size={18} />, label: 'Security & Password', desc: 'Manage your login credentials' },
                  { icon: <Bell size={18} />, label: 'Notification Preferences', desc: 'Control your alert settings' },
                  { icon: <User size={18} />, label: 'Privacy Settings', desc: 'Manage your data and visibility' },
                ].map((item, i) => (
                  <button key={i} className="w-full flex items-center justify-between p-6 hover:bg-brand-bg rounded-[2rem] transition-all group text-left">
                    <div className="flex items-center space-x-5">
                      <div className="w-12 h-12 bg-brand-bg group-hover:bg-white rounded-2xl flex items-center justify-center text-brand-primary/40 group-hover:text-brand-accent transition-all">
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-bold text-brand-primary">{item.label}</p>
                        <p className="text-[10px] text-brand-primary/40 font-medium">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-brand-primary/20 group-hover:text-brand-primary transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
