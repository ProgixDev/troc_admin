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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      admin_role_permissions: {
        Row: {
          permissions: NonNullable<Json>
          role: string
        }
        ComputedFields: never
        Insert: {
          permissions?: NonNullable<Json>
          role: string
        }
        Update: {
          permissions?: NonNullable<Json>
          role?: string
        }
        Relationships: []
      }
      admin_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      admin_users: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string
          id: string
          is_active: boolean | null
          last_login_at: string | null
          name: string
          role: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email: string
          id: string
          is_active?: boolean | null
          last_login_at?: string | null
          name: string
          role?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string
          id?: string
          is_active?: boolean | null
          last_login_at?: string | null
          name?: string
          role?: string
        }
        Relationships: []
      }
      admins: {
        Row: {
          created_at: string
          name: string
          role: Database["public"]["Enums"]["admin_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          name?: string
          role?: Database["public"]["Enums"]["admin_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          name?: string
          role?: Database["public"]["Enums"]["admin_role"]
          user_id?: string
        }
        Relationships: []
      }
      badges: {
        Row: {
          active: boolean
          created_at: string
          criteria: string
          description: string
          icon: string
          id: string
          name: string
          position: number
          slug: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          criteria?: string
          description?: string
          icon?: string
          id?: string
          name: string
          position?: number
          slug: string
        }
        Update: {
          active?: boolean
          created_at?: string
          criteria?: string
          description?: string
          icon?: string
          id?: string
          name?: string
          position?: number
          slug?: string
        }
        Relationships: []
      }
      boost_packages: {
        Row: {
          active: boolean
          currency: string
          duration_hours: number
          id: string
          label: string
          position: number
          price: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          currency?: string
          duration_hours: number
          id: string
          label: string
          position?: number
          price?: number
        }
        Update: {
          active?: boolean
          currency?: string
          duration_hours?: number
          id?: string
          label?: string
          position?: number
          price?: number
        }
        Relationships: []
      }
      catalog_categories: {
        Row: {
          active: boolean
          icon: string
          id: string
          kind: Database["public"]["Enums"]["listing_kind"]
          label: string
          position: number
          slug: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          icon?: string
          id?: string
          kind: Database["public"]["Enums"]["listing_kind"]
          label: string
          position?: number
          slug: string
        }
        Update: {
          active?: boolean
          icon?: string
          id?: string
          kind?: Database["public"]["Enums"]["listing_kind"]
          label?: string
          position?: number
          slug?: string
        }
        Relationships: []
      }
      catalog_options: {
        Row: {
          active: boolean
          category_id: string
          id: string
          label: string
          position: number
          slug: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category_id: string
          id?: string
          label: string
          position?: number
          slug: string
        }
        Update: {
          active?: boolean
          category_id?: string
          id?: string
          label?: string
          position?: number
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalog_options_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string
          id: string
          last_message_at: string
          listing_id: string | null
          participant_a: string
          participant_b: string
          proposal_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_message_at?: string
          listing_id?: string | null
          participant_a: string
          participant_b: string
          proposal_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          last_message_at?: string
          listing_id?: string | null
          participant_a?: string
          participant_b?: string
          proposal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversations_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_participant_a_fkey"
            columns: ["participant_a"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_participant_b_fkey"
            columns: ["participant_b"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      device_tokens: {
        Row: {
          id: string
          platform: string
          token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          platform?: string
          token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          id?: string
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "device_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dispute_messages: {
        Row: {
          author_id: string | null
          body: string
          created_at: string
          dispute_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          created_at?: string
          dispute_id: string
          id?: string
        }
        Update: {
          author_id?: string | null
          body?: string
          created_at?: string
          dispute_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dispute_messages_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispute_messages_dispute_id_fkey"
            columns: ["dispute_id"]
            isOneToOne: false
            referencedRelation: "disputes"
            referencedColumns: ["id"]
          },
        ]
      }
      disputes: {
        Row: {
          id: string
          listing_id: string | null
          opened_at: string
          reason: string
          reference: string
          reported_id: string | null
          reporter_id: string | null
          resolved_at: string | null
          resolved_by: string | null
          severity: Database["public"]["Enums"]["dispute_severity"]
          status: Database["public"]["Enums"]["dispute_status"]
        }
        ComputedFields: never
        Insert: {
          id?: string
          listing_id?: string | null
          opened_at?: string
          reason: string
          reference?: string
          reported_id?: string | null
          reporter_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: Database["public"]["Enums"]["dispute_severity"]
          status?: Database["public"]["Enums"]["dispute_status"]
        }
        Update: {
          id?: string
          listing_id?: string | null
          opened_at?: string
          reason?: string
          reference?: string
          reported_id?: string | null
          reporter_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: Database["public"]["Enums"]["dispute_severity"]
          status?: Database["public"]["Enums"]["dispute_status"]
        }
        Relationships: [
          {
            foreignKeyName: "disputes_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disputes_reported_id_fkey"
            columns: ["reported_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disputes_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disputes_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites: {
        Row: {
          created_at: string
          listing_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          listing_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          listing_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "favorites_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_accepted_options: {
        Row: {
          listing_id: string
          option_id: string
        }
        ComputedFields: never
        Insert: {
          listing_id: string
          option_id: string
        }
        Update: {
          listing_id?: string
          option_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_accepted_options_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "listing_accepted_options_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "catalog_options"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_boosts: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          listing_id: string
          package_id: string | null
          starts_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          listing_id: string
          package_id?: string | null
          starts_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          listing_id?: string
          package_id?: string | null
          starts_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_boosts_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "listing_boosts_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "boost_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "listing_boosts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_photos: {
        Row: {
          created_at: string
          id: string
          listing_id: string
          position: number
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          listing_id: string
          position?: number
          storage_path: string
        }
        Update: {
          created_at?: string
          id?: string
          listing_id?: string
          position?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_photos_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_reports: {
        Row: {
          created_at: string
          detail: string | null
          id: string
          listing_id: string
          reason: string
          reporter_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          id?: string
          listing_id: string
          reason: string
          reporter_id?: string | null
        }
        Update: {
          created_at?: string
          detail?: string | null
          id?: string
          listing_id?: string
          reason?: string
          reporter_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "listing_reports_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "listing_reports_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_wanted_categories: {
        Row: {
          category_id: string
          listing_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          listing_id: string
        }
        Update: {
          category_id?: string
          listing_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_wanted_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "listing_wanted_categories_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      listings: {
        Row: {
          accepts_financial: boolean
          author_id: string
          category_id: string | null
          city: string | null
          created_at: string
          description: string
          flags: string[]
          id: string
          kind: Database["public"]["Enums"]["listing_kind"]
          moderated_at: string | null
          moderated_by: string | null
          offered_details: string | null
          option_id: string | null
          published_at: string | null
          region: string | null
          rejection_detail: string | null
          rejection_reason: string | null
          requested_details: string | null
          requested_service: string | null
          status: Database["public"]["Enums"]["listing_status"]
          title: string
          views: number
          wants: string | null
        }
        ComputedFields: never
        Insert: {
          accepts_financial?: boolean
          author_id: string
          category_id?: string | null
          city?: string | null
          created_at?: string
          description?: string
          flags?: string[]
          id?: string
          kind: Database["public"]["Enums"]["listing_kind"]
          moderated_at?: string | null
          moderated_by?: string | null
          offered_details?: string | null
          option_id?: string | null
          published_at?: string | null
          region?: string | null
          rejection_detail?: string | null
          rejection_reason?: string | null
          requested_details?: string | null
          requested_service?: string | null
          status?: Database["public"]["Enums"]["listing_status"]
          title: string
          views?: number
          wants?: string | null
        }
        Update: {
          accepts_financial?: boolean
          author_id?: string
          category_id?: string | null
          city?: string | null
          created_at?: string
          description?: string
          flags?: string[]
          id?: string
          kind?: Database["public"]["Enums"]["listing_kind"]
          moderated_at?: string | null
          moderated_by?: string | null
          offered_details?: string | null
          option_id?: string | null
          published_at?: string | null
          region?: string | null
          rejection_detail?: string | null
          rejection_reason?: string | null
          requested_details?: string | null
          requested_service?: string | null
          status?: Database["public"]["Enums"]["listing_status"]
          title?: string
          views?: number
          wants?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "listings_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "listings_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "listings_moderated_by_fkey"
            columns: ["moderated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "listings_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "catalog_options"
            referencedColumns: ["id"]
          },
        ]
      }
      member_catalog: {
        Row: {
          option_id: string
          role: Database["public"]["Enums"]["catalog_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          option_id: string
          role: Database["public"]["Enums"]["catalog_role"]
          user_id: string
        }
        Update: {
          option_id?: string
          role?: Database["public"]["Enums"]["catalog_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_catalog_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "catalog_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_catalog_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      member_categories: {
        Row: {
          category_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          user_id: string
        }
        Update: {
          category_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_categories_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      member_objects: {
        Row: {
          category_id: string | null
          created_at: string
          description: string
          id: string
          label: string
          photo_path: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          description?: string
          id?: string
          label: string
          photo_path?: string | null
          user_id: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description?: string
          id?: string
          label?: string
          photo_path?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_objects_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_objects_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      member_preferences: {
        Row: {
          category_id: string
          role: Database["public"]["Enums"]["catalog_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          role: Database["public"]["Enums"]["catalog_role"]
          user_id: string
        }
        Update: {
          category_id?: string
          role?: Database["public"]["Enums"]["catalog_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_preferences_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          body: string
          conversation_id: string
          created_at: string
          id: string
          read_at: string | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          conversation_id: string
          created_at?: string
          id?: string
          read_at?: string | null
          sender_id: string
        }
        Update: {
          body?: string
          conversation_id?: string
          created_at?: string
          id?: string
          read_at?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string
          conversation_id: string | null
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["notification_kind"]
          listing_id: string | null
          message_count: number
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          conversation_id?: string | null
          created_at?: string
          id?: string
          kind: Database["public"]["Enums"]["notification_kind"]
          listing_id?: string | null
          message_count?: number
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string
          conversation_id?: string | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["notification_kind"]
          listing_id?: string | null
          message_count?: number
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          method: string
          paid_at: string | null
          plan_id: string | null
          reference: string | null
          status: Database["public"]["Enums"]["payment_status"]
          subscription_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          method?: string
          paid_at?: string | null
          plan_id?: string | null
          reference?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          subscription_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          method?: string
          paid_at?: string | null
          plan_id?: string | null
          reference?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          subscription_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "pricing_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_plans: {
        Row: {
          active: boolean
          currency: string
          free_listings: number
          id: string
          label: string
          period: string
          position: number
          price: number
          trial_days: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          currency?: string
          free_listings?: number
          id: string
          label: string
          period: string
          position?: number
          price: number
          trial_days?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          currency?: string
          free_listings?: number
          id?: string
          label?: string
          period?: string
          position?: number
          price?: number
          trial_days?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string
          city: string | null
          created_at: string
          email: string
          first_name: string
          id: string
          is_certified_pro: boolean
          last_name: string
          onboarded_at: string | null
          plan: Database["public"]["Enums"]["user_plan"]
          rating: number
          region: string | null
          siret: string | null
          siret_company_name: string | null
          siret_verified_at: string | null
          status: Database["public"]["Enums"]["user_status"]
          trades: number
          travel_radius_km: number | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string
          city?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id: string
          is_certified_pro?: boolean
          last_name?: string
          onboarded_at?: string | null
          plan?: Database["public"]["Enums"]["user_plan"]
          rating?: number
          region?: string | null
          siret?: string | null
          siret_company_name?: string | null
          siret_verified_at?: string | null
          status?: Database["public"]["Enums"]["user_status"]
          trades?: number
          travel_radius_km?: number | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string
          city?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          is_certified_pro?: boolean
          last_name?: string
          onboarded_at?: string | null
          plan?: Database["public"]["Enums"]["user_plan"]
          rating?: number
          region?: string | null
          siret?: string | null
          siret_company_name?: string | null
          siret_verified_at?: string | null
          status?: Database["public"]["Enums"]["user_status"]
          trades?: number
          travel_radius_km?: number | null
        }
        Relationships: []
      }
      proposals: {
        Row: {
          created_at: string
          financial_amount: number | null
          id: string
          listing_id: string | null
          message: string | null
          offer_kind: Database["public"]["Enums"]["offer_kind"]
          offered_summary: string
          recipient_id: string
          requested_summary: string
          responded_at: string | null
          sender_id: string
          status: Database["public"]["Enums"]["proposal_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          financial_amount?: number | null
          id?: string
          listing_id?: string | null
          message?: string | null
          offer_kind?: Database["public"]["Enums"]["offer_kind"]
          offered_summary?: string
          recipient_id: string
          requested_summary?: string
          responded_at?: string | null
          sender_id: string
          status?: Database["public"]["Enums"]["proposal_status"]
        }
        Update: {
          created_at?: string
          financial_amount?: number | null
          id?: string
          listing_id?: string | null
          message?: string | null
          offer_kind?: Database["public"]["Enums"]["offer_kind"]
          offered_summary?: string
          recipient_id?: string
          requested_summary?: string
          responded_at?: string | null
          sender_id?: string
          status?: Database["public"]["Enums"]["proposal_status"]
        }
        Relationships: [
          {
            foreignKeyName: "proposals_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ratings: {
        Row: {
          comment: string
          created_at: string
          id: string
          proposal_id: string
          ratee_id: string
          rater_id: string
          stars: number
        }
        ComputedFields: never
        Insert: {
          comment?: string
          created_at?: string
          id?: string
          proposal_id: string
          ratee_id: string
          rater_id: string
          stars: number
        }
        Update: {
          comment?: string
          created_at?: string
          id?: string
          proposal_id?: string
          ratee_id?: string
          rater_id?: string
          stars?: number
        }
        Relationships: [
          {
            foreignKeyName: "ratings_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ratings_ratee_id_fkey"
            columns: ["ratee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ratings_rater_id_fkey"
            columns: ["rater_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          canceled_at: string | null
          current_period_end: string | null
          id: string
          plan_id: string
          started_at: string
          status: Database["public"]["Enums"]["subscription_status"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canceled_at?: string | null
          current_period_end?: string | null
          id?: string
          plan_id: string
          started_at?: string
          status?: Database["public"]["Enums"]["subscription_status"]
          user_id: string
        }
        Update: {
          canceled_at?: string | null
          current_period_end?: string | null
          id?: string
          plan_id?: string
          started_at?: string
          status?: Database["public"]["Enums"]["subscription_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "pricing_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_badges: {
        Row: {
          awarded_at: string
          awarded_by: string | null
          badge_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          awarded_at?: string
          awarded_by?: string | null
          badge_id: string
          user_id: string
        }
        Update: {
          awarded_at?: string
          awarded_by?: string | null
          badge_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_awarded_by_fkey"
            columns: ["awarded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_badges_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_badges: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_boosts: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_categories: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_dashboard: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_disputes: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_listings: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_payments: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_pricing: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_submissions: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_users: { Args: Record<PropertyKey, never>; Returns: Json }
      boost_listing: {
        Args: { p_listing_id: string; p_package_id: string }
        Returns: {
          created_at: string
          expires_at: string
          id: string
          listing_id: string
          package_id: string | null
          starts_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "listing_boosts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      ensure_profile: { Args: Record<PropertyKey, never>; Returns: undefined }
      fr_month: { Args: { n: number }; Returns: string }
      get_profile_reviews: { Args: { p_user: string }; Returns: Json }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_conversation_member: { Args: { conv: string }; Returns: boolean }
      open_conversation: {
        Args: { p_listing_id?: string; p_other: string; p_proposal_id?: string }
        Returns: string
      }
      platform_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      sponsored_listings: {
        Args: Record<PropertyKey, never>
        Returns: {
          listing_id: string
        }[]
      }
    }
    Enums: {
      admin_role: "super-admin" | "moderator" | "analyst"
      catalog_role: "offers" | "seeks"
      dispute_severity: "low" | "medium" | "high"
      dispute_status: "open" | "reviewing" | "resolved" | "dismissed"
      listing_kind: "service" | "object"
      listing_status: "pending" | "active" | "suspended" | "traded" | "rejected"
      notification_kind:
        | "match"
        | "message"
        | "proposal"
        | "rating"
        | "subscription"
        | "proposal_response"
        | "listing"
      offer_kind: "service" | "object" | "financial"
      payment_status: "pending" | "paid" | "refunded" | "failed"
      proposal_status: "pending" | "accepted" | "declined"
      subscription_status: "active" | "canceled"
      user_plan: "freemium" | "premium"
      user_status: "active" | "pending" | "suspended"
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
    Enums: {
      admin_role: ["super-admin", "moderator", "analyst"],
      catalog_role: ["offers", "seeks"],
      dispute_severity: ["low", "medium", "high"],
      dispute_status: ["open", "reviewing", "resolved", "dismissed"],
      listing_kind: ["service", "object"],
      listing_status: ["pending", "active", "suspended", "traded", "rejected"],
      notification_kind: [
        "match",
        "message",
        "proposal",
        "rating",
        "subscription",
        "proposal_response",
        "listing",
      ],
      offer_kind: ["service", "object", "financial"],
      payment_status: ["pending", "paid", "refunded", "failed"],
      proposal_status: ["pending", "accepted", "declined"],
      subscription_status: ["active", "canceled"],
      user_plan: ["freemium", "premium"],
      user_status: ["active", "pending", "suspended"],
    },
  },
} as const
