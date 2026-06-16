import { supabase, isSupabaseConfigured } from './db';
import { LocalStorageService, Category, Product, Slider, Combo, Post, Inquiry, QuoteRequest } from './mockData';

// Helper to determine if we should use Supabase or fallback to LocalStorage
export const isLiveMode = (): boolean => {
  return isSupabaseConfigured;
};

export const dataService = {
  // Categories
  getCategories: async (): Promise<Category[]> => {
    if (isLiveMode() && supabase) {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) {
        console.error('Error fetching categories:', error);
        return [];
      }
      return data || [];
    }
    return LocalStorageService.getCategories();
  },

  saveCategory: async (cat: Partial<Category> & { name: string }): Promise<Category> => {
    if (isLiveMode() && supabase) {
      const dbPayload = {
        name: cat.name,
        slug: cat.slug || cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        image_url: cat.image_url || '',
        sort_order: Number(cat.sort_order) || 0,
        is_active: cat.is_active !== false,
      };

      if (cat.id) {
        const { data, error } = await supabase
          .from('categories')
          .update(dbPayload)
          .eq('id', cat.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('categories')
          .insert([dbPayload])
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    }
    return LocalStorageService.saveCategory(cat);
  },

  deleteCategory: async (id: string): Promise<boolean> => {
    if (isLiveMode() && supabase) {
      const { error } = await supabase.from('categories').delete().eq('id', id);
      if (error) {
        console.error('Error deleting category:', error);
        return false;
      }
      return true;
    }
    return LocalStorageService.deleteCategory(id);
  },

  // Products
  getProducts: async (): Promise<Product[]> => {
    if (isLiveMode() && supabase) {
      const { data: prods, error: prodErr } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (prodErr) {
        console.error('Error fetching products:', prodErr);
        return [];
      }

      const { data: imgs, error: imgErr } = await supabase
        .from('product_images')
        .select('*')
        .order('sort_order', { ascending: true });

      if (imgErr) {
        console.error('Error fetching product images:', imgErr);
      }

      return (prods || []).map(p => ({
        ...p,
        images: (imgs || [])
          .filter(img => img.product_id === p.id)
          .map(img => img.image_url),
      }));
    }
    return LocalStorageService.getProducts();
  },

  saveProduct: async (prod: Partial<Product> & { name: string }): Promise<Product> => {
    if (isLiveMode() && supabase) {
      const dbPayload = {
        name: prod.name,
        slug: prod.slug || prod.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        sku: prod.sku || 'SKU-' + Date.now(),
        category_id: prod.category_id || null,
        brand: prod.brand || '',
        price: Number(prod.price) || 0,
        sale_price: prod.sale_price ? Number(prod.sale_price) : null,
        is_in_stock: prod.is_in_stock !== false,
        material: prod.material || '',
        color: prod.color || '',
        dimensions: prod.dimensions || '',
        style: prod.style || '',
        technology: prod.technology || '',
        origin: prod.origin || '',
        warranty: prod.warranty || '',
        short_description: prod.short_description || '',
        description: prod.description || '',
        specifications: prod.specifications || {},
        seo_title: prod.seo_title || prod.name,
        seo_description: prod.seo_description || '',
        og_image: prod.og_image || '',
        is_active: prod.is_active !== false,
        is_featured: !!prod.is_featured,
        is_best_seller: !!prod.is_best_seller,
        is_promotion: !!prod.is_promotion,
      };

      let savedProd: any;
      if (prod.id) {
        const { data, error } = await supabase
          .from('products')
          .update(dbPayload)
          .eq('id', prod.id)
          .select()
          .single();
        if (error) throw error;
        savedProd = data;
      } else {
        const { data, error } = await supabase
          .from('products')
          .insert([dbPayload])
          .select()
          .single();
        if (error) throw error;
        savedProd = data;
      }

      // Handle images: delete existing and write new ones
      if (prod.images) {
        await supabase.from('product_images').delete().eq('product_id', savedProd.id);
        if (prod.images.length > 0) {
          const imgPayloads = prod.images.map((url, idx) => ({
            product_id: savedProd.id,
            image_url: url,
            sort_order: idx,
          }));
          await supabase.from('product_images').insert(imgPayloads);
        }
      }

      return {
        ...savedProd,
        images: prod.images || [],
      };
    }
    return LocalStorageService.saveProduct(prod);
  },

  deleteProduct: async (id: string): Promise<boolean> => {
    if (isLiveMode() && supabase) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) {
        console.error('Error deleting product:', error);
        return false;
      }
      return true;
    }
    return LocalStorageService.deleteProduct(id);
  },

  // Sliders
  getSliders: async (): Promise<Slider[]> => {
    if (isLiveMode() && supabase) {
      const { data, error } = await supabase
        .from('sliders')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) {
        console.error('Error fetching sliders:', error);
        return [];
      }
      return data || [];
    }
    return LocalStorageService.getSliders();
  },

  saveSlider: async (slide: Partial<Slider>): Promise<Slider> => {
    if (isLiveMode() && supabase) {
      const dbPayload = {
        title: slide.title || '',
        description: slide.description || '',
        image_desktop: slide.image_desktop || '',
        image_mobile: slide.image_mobile || '',
        cta_text: slide.cta_text || '',
        cta_link: slide.cta_link || '',
        sort_order: Number(slide.sort_order) || 0,
        is_active: slide.is_active !== false,
      };

      if (slide.id) {
        const { data, error } = await supabase
          .from('sliders')
          .update(dbPayload)
          .eq('id', slide.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('sliders')
          .insert([dbPayload])
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    }
    return LocalStorageService.saveSlider(slide);
  },

  deleteSlider: async (id: string): Promise<boolean> => {
    if (isLiveMode() && supabase) {
      const { error } = await supabase.from('sliders').delete().eq('id', id);
      if (error) {
        console.error('Error deleting slider:', error);
        return false;
      }
      return true;
    }
    return LocalStorageService.deleteSlider(id);
  },

  // Combos
  getCombos: async (): Promise<Combo[]> => {
    if (isLiveMode() && supabase) {
      const { data: combos, error: comboErr } = await supabase
        .from('combos')
        .select('*')
        .order('created_at', { ascending: false });

      if (comboErr) {
        console.error('Error fetching combos:', comboErr);
        return [];
      }

      const { data: items, error: itemErr } = await supabase
        .from('combo_items')
        .select('*');

      if (itemErr) {
        console.error('Error fetching combo items:', itemErr);
      }

      return (combos || []).map(c => ({
        ...c,
        product_ids: (items || [])
          .filter(i => i.combo_id === c.id)
          .map(i => i.product_id),
      }));
    }
    return LocalStorageService.getCombos();
  },

  saveCombo: async (combo: Partial<Combo> & { name: string }): Promise<Combo> => {
    if (isLiveMode() && supabase) {
      const dbPayload = {
        name: combo.name,
        slug: combo.slug || combo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        description: combo.description || '',
        price: Number(combo.price) || 0,
        sale_price: combo.sale_price ? Number(combo.sale_price) : null,
        image_url: combo.image_url || '',
        is_active: combo.is_active !== false,
      };

      let savedCombo: any;
      if (combo.id) {
        const { data, error } = await supabase
          .from('combos')
          .update(dbPayload)
          .eq('id', combo.id)
          .select()
          .single();
        if (error) throw error;
        savedCombo = data;
      } else {
        const { data, error } = await supabase
          .from('combos')
          .insert([dbPayload])
          .select()
          .single();
        if (error) throw error;
        savedCombo = data;
      }

      // Handle items
      if (combo.product_ids) {
        await supabase.from('combo_items').delete().eq('combo_id', savedCombo.id);
        if (combo.product_ids.length > 0) {
          const itemPayloads = combo.product_ids.map(pId => ({
            combo_id: savedCombo.id,
            product_id: pId,
            quantity: 1,
          }));
          await supabase.from('combo_items').insert(itemPayloads);
        }
      }

      return {
        ...savedCombo,
        product_ids: combo.product_ids || [],
      };
    }
    return LocalStorageService.saveCombo(combo);
  },

  deleteCombo: async (id: string): Promise<boolean> => {
    if (isLiveMode() && supabase) {
      const { error } = await supabase.from('combos').delete().eq('id', id);
      if (error) {
        console.error('Error deleting combo:', error);
        return false;
      }
      return true;
    }
    return LocalStorageService.deleteCombo(id);
  },

  // Posts
  getPosts: async (): Promise<Post[]> => {
    if (isLiveMode() && supabase) {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) {
        console.error('Error fetching posts:', error);
        return [];
      }
      return data || [];
    }
    return LocalStorageService.getPosts();
  },

  savePost: async (post: Partial<Post> & { title: string }): Promise<Post> => {
    if (isLiveMode() && supabase) {
      const dbPayload = {
        title: post.title,
        slug: post.slug || post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        summary: post.summary || '',
        content: post.content || '',
        image_url: post.image_url || '',
        seo_title: post.seo_title || post.title,
        seo_description: post.seo_description || '',
        seo_keywords: post.seo_keywords || '',
        og_image: post.og_image || '',
        is_active: post.is_active !== false,
        is_featured: !!post.is_featured,
      };

      if (post.id) {
        const { data, error } = await supabase
          .from('posts')
          .update(dbPayload)
          .eq('id', post.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('posts')
          .insert([dbPayload])
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    }
    return LocalStorageService.savePost(post);
  },

  deletePost: async (id: string): Promise<boolean> => {
    if (isLiveMode() && supabase) {
      const { error } = await supabase.from('posts').delete().eq('id', id);
      if (error) {
        console.error('Error deleting post:', error);
        return false;
      }
      return true;
    }
    return LocalStorageService.deletePost(id);
  },

  // Settings
  getSettings: async (): Promise<any> => {
    if (isLiveMode() && supabase) {
      const { data, error } = await supabase.from('settings').select('*');
      if (error) {
        console.error('Error fetching settings:', error);
        return LocalStorageService.getSettings();
      }
      const settingsMap: Record<string, any> = {};
      data?.forEach(row => {
        settingsMap[row.key] = row.value;
      });
      // Merge with default settings to prevent missing keys
      const defaults = await LocalStorageService.getSettings();
      return { ...defaults, ...settingsMap };
    }
    return LocalStorageService.getSettings();
  },

  saveSettings: async (settings: Record<string, any>): Promise<any> => {
    if (isLiveMode() && supabase) {
      for (const [key, value] of Object.entries(settings)) {
        const { error } = await supabase
          .from('settings')
          .upsert({ key, value }, { onConflict: 'key' });
        if (error) console.error(`Error saving setting ${key}:`, error);
      }
      return dataService.getSettings();
    }
    return LocalStorageService.saveSettings(settings);
  },

  // Pages
  getPages: async (): Promise<any> => {
    if (isLiveMode() && supabase) {
      const { data, error } = await supabase.from('page_contents').select('*');
      if (error) {
        console.error('Error fetching page contents:', error);
        return LocalStorageService.getPages();
      }
      const pagesMap: Record<string, any> = {};
      data?.forEach(row => {
        pagesMap[row.page] = row.content;
      });
      const defaults = await LocalStorageService.getPages();
      return { ...defaults, ...pagesMap };
    }
    return LocalStorageService.getPages();
  },

  savePage: async (pageKey: string, content: any): Promise<any> => {
    if (isLiveMode() && supabase) {
      const { error } = await supabase
        .from('page_contents')
        .upsert({ page: pageKey, content }, { onConflict: 'page' });
      if (error) throw error;
      const pages = await dataService.getPages();
      return pages[pageKey];
    }
    return LocalStorageService.savePage(pageKey as any, content);
  },

  // Inquiries
  getInquiries: async (): Promise<Inquiry[]> => {
    if (isLiveMode() && supabase) {
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) {
        console.error('Error fetching inquiries:', error);
        return [];
      }
      return data || [];
    }
    return LocalStorageService.getInquiries();
  },

  saveInquiry: async (inq: Partial<Inquiry> & { name: string; phone: string }): Promise<Inquiry> => {
    if (isLiveMode() && supabase) {
      const dbPayload = {
        name: inq.name,
        phone: inq.phone,
        email: inq.email || '',
        message: inq.message || '',
        status: inq.status || 'pending',
        notes: inq.notes || '',
      };

      if (inq.id) {
        const { data, error } = await supabase
          .from('inquiries')
          .update(dbPayload)
          .eq('id', inq.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('inquiries')
          .insert([dbPayload])
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    }
    return LocalStorageService.saveInquiry(inq);
  },

  deleteInquiry: async (id: string): Promise<boolean> => {
    if (isLiveMode() && supabase) {
      const { error } = await supabase.from('inquiries').delete().eq('id', id);
      if (error) {
        console.error('Error deleting inquiry:', error);
        return false;
      }
      return true;
    }
    return LocalStorageService.deleteInquiry(id);
  },

  // Quote Requests
  getQuoteRequests: async (): Promise<QuoteRequest[]> => {
    if (isLiveMode() && supabase) {
      const { data, error } = await supabase
        .from('quote_requests')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) {
        console.error('Error fetching quote requests:', error);
        return [];
      }
      return data || [];
    }
    return LocalStorageService.getQuoteRequests();
  },

  saveQuoteRequest: async (qr: Partial<QuoteRequest> & { name: string; phone: string; target_type: 'product' | 'combo'; target_id: string }): Promise<QuoteRequest> => {
    if (isLiveMode() && supabase) {
      const dbPayload = {
        name: qr.name,
        phone: qr.phone,
        email: qr.email || '',
        target_type: qr.target_type,
        target_id: qr.target_id,
        message: qr.message || '',
        status: qr.status || 'pending',
        notes: qr.notes || '',
      };

      if (qr.id) {
        const { data, error } = await supabase
          .from('quote_requests')
          .update(dbPayload)
          .eq('id', qr.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('quote_requests')
          .insert([dbPayload])
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    }
    return LocalStorageService.saveQuoteRequest(qr);
  },

  deleteQuoteRequest: async (id: string): Promise<boolean> => {
    if (isLiveMode() && supabase) {
      const { error } = await supabase.from('quote_requests').delete().eq('id', id);
      if (error) {
        console.error('Error deleting quote request:', error);
        return false;
      }
      return true;
    }
    return LocalStorageService.deleteQuoteRequest(id);
  },

  // File Upload Helper
  uploadFile: async (file: File, folder: string = 'uploads'): Promise<string> => {
    const configured = isLiveMode() && !!supabase;
    console.log(`[Upload] Supabase configured: ${configured}`);

    if (configured && supabase) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
      const filePath = `${folder}/${fileName}`;
      console.log(`[Upload] Upload path: ${filePath}`);

      const { error: uploadError } = await supabase.storage
        .from('website')
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        console.error(`[Upload] Upload error:`, uploadError);
        throw uploadError;
      }

      const { data } = supabase.storage
        .from('website')
        .getPublicUrl(filePath);

      console.log(`[Upload] Public URL sau khi upload: ${data.publicUrl}`);
      return data.publicUrl;
    } else {
      console.log(`[Upload] Fallback to Base64 in Demo Mode`);
      // Demo Mode: read file as Base64 data URL
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result as string);
        };
        reader.onerror = () => {
          reject(new Error('FileReader failed'));
        };
        reader.readAsDataURL(file);
      });
    }
  },
};
