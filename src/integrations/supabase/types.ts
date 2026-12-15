export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      admin_emails: {
        Row: {
          created_at: string
          email: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
        }
        Update: {
          created_at?: string
          email?: string
        }
        Relationships: []
      }
      bundle_products: {
        Row: {
          bundle_id: string
          position: number
          product_id: string
        }
        ComputedFields: never
        Insert: {
          bundle_id: string
          position?: number
          product_id: string
        }
        Update: {
          bundle_id?: string
          position?: number
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bundle_products_bundle_id_fkey"
            columns: ["bundle_id"]
            isOneToOne: false
            referencedRelation: "bundles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bundle_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      bundles: {
        Row: {
          created_at: string
          detailed_description: string
          id: string
          image_url: string | null
          include_consultation: boolean
          includes: string[]
          is_active: boolean
          learn: string[]
          position: number
          price_amount: number | null
          price_currency: string
          purchase_instructions: string
          short_description: string
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detailed_description?: string
          id?: string
          image_url?: string | null
          include_consultation?: boolean
          includes?: string[]
          is_active?: boolean
          learn?: string[]
          position?: number
          price_amount?: number | null
          price_currency?: string
          purchase_instructions?: string
          short_description?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          detailed_description?: string
          id?: string
          image_url?: string | null
          include_consultation?: boolean
          includes?: string[]
          is_active?: boolean
          learn?: string[]
          position?: number
          price_amount?: number | null
          price_currency?: string
          purchase_instructions?: string
          short_description?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      consultation: {
        Row: {
          created_at: string
          detailed_description: string
          form_url: string
          how_it_works: string[]
          id: string
          includes: string[]
          is_active: boolean
          price_amount: number | null
          price_currency: string
          short_description: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detailed_description?: string
          form_url?: string
          how_it_works?: string[]
          id?: string
          includes?: string[]
          is_active?: boolean
          price_amount?: number | null
          price_currency?: string
          short_description?: string
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          detailed_description?: string
          form_url?: string
          how_it_works?: string[]
          id?: string
          includes?: string[]
          is_active?: boolean
          price_amount?: number | null
          price_currency?: string
          short_description?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_settings: {
        Row: {
          email: string
          facebook_url: string
          id: string
          instagram_handle: string
          instagram_url: string
          location: string
          phone: string
          updated_at: string
          viber_number: string
          whatsapp_number: string
        }
        ComputedFields: never
        Insert: {
          email?: string
          facebook_url?: string
          id?: string
          instagram_handle?: string
          instagram_url?: string
          location?: string
          phone?: string
          updated_at?: string
          viber_number?: string
          whatsapp_number?: string
        }
        Update: {
          email?: string
          facebook_url?: string
          id?: string
          instagram_handle?: string
          instagram_url?: string
          location?: string
          phone?: string
          updated_at?: string
          viber_number?: string
          whatsapp_number?: string
        }
        Relationships: []
      }
      free_resources: {
        Row: {
          created_at: string
          cta_label: string
          description: string
          external_url: string | null
          file_url: string | null
          id: string
          image_url: string | null
          is_active: boolean
          meta: string | null
          position: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cta_label?: string
          description?: string
          external_url?: string | null
          file_url?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          meta?: string | null
          position?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          cta_label?: string
          description?: string
          external_url?: string | null
          file_url?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          meta?: string | null
          position?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      media_appearances: {
        Row: {
          created_at: string
          description: string
          id: string
          image_url: string | null
          is_active: boolean
          source: string | null
          title: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          source?: string | null
          title: string
          updated_at?: string
          url?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          source?: string | null
          title?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      payment_settings: {
        Row: {
          account: string
          bank: string
          id: string
          note: string
          recipient: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account?: string
          bank?: string
          id?: string
          note?: string
          recipient?: string
          updated_at?: string
        }
        Update: {
          account?: string
          bank?: string
          id?: string
          note?: string
          recipient?: string
          updated_at?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          created_at: string
          detailed_description: string
          id: string
          image_url: string | null
          includes: string[]
          is_active: boolean
          learn: string[]
          position: number
          price_amount: number | null
          price_currency: string
          purchase_instructions: string
          short_description: string
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detailed_description?: string
          id?: string
          image_url?: string | null
          includes?: string[]
          is_active?: boolean
          learn?: string[]
          position?: number
          price_amount?: number | null
          price_currency?: string
          purchase_instructions?: string
          short_description?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          detailed_description?: string
          id?: string
          image_url?: string | null
          includes?: string[]
          is_active?: boolean
          learn?: string[]
          position?: number
          price_amount?: number | null
          price_currency?: string
          purchase_instructions?: string
          short_description?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_content: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          author: string
          created_at: string
          id: string
          is_active: boolean
          position: number
          quote: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string
          created_at?: string
          id?: string
          is_active?: boolean
          position?: number
          quote?: string
          updated_at?: string
        }
        Update: {
          author?: string
          created_at?: string
          id?: string
          is_active?: boolean
          position?: number
          quote?: string
          updated_at?: string
        }
        Relationships: []
      }
      webinars: {
        Row: {
          created_at: string
          description: string
          event_date: string | null
          event_time: string | null
          id: string
          image_url: string | null
          is_active: boolean
          registration_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          event_date?: string | null
          event_time?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          registration_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          event_date?: string | null
          event_time?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          registration_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_public_consultation: {
        Args: { only_active?: boolean }
        Returns: {
          created_at: string
          detailed_description: string
          form_url: string
          how_it_works: string[]
          id: string
          includes: string[]
          is_active: boolean
          price_amount: number | null
          price_currency: string
          short_description: string
          title: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "consultation"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_public_contact_settings: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          facebook_url: string
          id: string
          instagram_handle: string
          instagram_url: string
          location: string
          phone: string
          updated_at: string
          viber_number: string
          whatsapp_number: string
        }[]
        SetofOptions: {
          from: "*"
          to: "contact_settings"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_public_payment_settings: {
        Args: Record<PropertyKey, never>
        Returns: {
          account: string
          bank: string
          id: string
          note: string
          recipient: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "payment_settings"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
