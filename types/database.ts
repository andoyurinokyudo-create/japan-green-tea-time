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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      jgt_beta_testers: {
        Row: {
          cohort: string
          registered_at: string
          user_id: string
        }
        Insert: {
          cohort?: string
          registered_at?: string
          user_id: string
        }
        Update: {
          cohort?: string
          registered_at?: string
          user_id?: string
        }
        Relationships: []
      }
      jgt_tester_feedback: {
        Row: {
          category: string
          created_at: string
          id: string
          is_published: boolean
          message: string
          public_testimonial_opt_in: boolean
          rating: number
          user_id: string
        }
        Insert: {
          category: string
          created_at?: string
          id?: string
          is_published?: boolean
          message: string
          public_testimonial_opt_in?: boolean
          rating: number
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          is_published?: boolean
          message?: string
          public_testimonial_opt_in?: boolean
          rating?: number
          user_id?: string
        }
        Relationships: []
      }

      jgt_lesson_progress: {
        Row: {
          completed_at: string | null
          last_position: NonNullable<Json>
          lesson_id: string
          progress_percent: number
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          last_position?: NonNullable<Json>
          lesson_id: string
          progress_percent?: number
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          last_position?: NonNullable<Json>
          lesson_id?: string
          progress_percent?: number
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "jgt_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "jgt_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      jgt_lessons: {
        Row: {
          audio_urls: NonNullable<Json>
          category: string
          content: NonNullable<Json>
          created_at: string
          day_number: number
          id: string
          is_published: boolean
          jlpt_levels: string[]
          summary: string | null
          title: string
          updated_at: string
          video_urls: string[]
        }
        ComputedFields: never
        Insert: {
          audio_urls?: NonNullable<Json>
          category: string
          content?: NonNullable<Json>
          created_at?: string
          day_number: number
          id?: string
          is_published?: boolean
          jlpt_levels?: string[]
          summary?: string | null
          title: string
          updated_at?: string
          video_urls?: string[]
        }
        Update: {
          audio_urls?: NonNullable<Json>
          category?: string
          content?: NonNullable<Json>
          created_at?: string
          day_number?: number
          id?: string
          is_published?: boolean
          jlpt_levels?: string[]
          summary?: string | null
          title?: string
          updated_at?: string
          video_urls?: string[]
        }
        Relationships: []
      }
      jgt_memberships: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          provider: string | null
          provider_customer_id: string | null
          provider_subscription_id: string | null
          starts_at: string | null
          status: Database["public"]["Enums"]["jgt_membership_status"]
          tier: Database["public"]["Enums"]["jgt_membership_tier"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          provider?: string | null
          provider_customer_id?: string | null
          provider_subscription_id?: string | null
          starts_at?: string | null
          status?: Database["public"]["Enums"]["jgt_membership_status"]
          tier: Database["public"]["Enums"]["jgt_membership_tier"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          provider?: string | null
          provider_customer_id?: string | null
          provider_subscription_id?: string | null
          starts_at?: string | null
          status?: Database["public"]["Enums"]["jgt_membership_status"]
          tier?: Database["public"]["Enums"]["jgt_membership_tier"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      jgt_profiles: {
        Row: {
          created_at: string
          display_name: string | null
          preferred_language: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          preferred_language?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          preferred_language?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      jgt_quiz_attempts: {
        Row: {
          answers: NonNullable<Json>
          feedback: NonNullable<Json>
          id: string
          lesson_id: string
          max_score: number | null
          score: number | null
          submitted_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          feedback?: NonNullable<Json>
          id?: string
          lesson_id: string
          max_score?: number | null
          score?: number | null
          submitted_at?: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          feedback?: NonNullable<Json>
          id?: string
          lesson_id?: string
          max_score?: number | null
          score?: number | null
          submitted_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "jgt_quiz_attempts_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "jgt_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      jgt_quiz_questions: {
        Row: {
          created_at: string
          feedback: NonNullable<Json>
          id: string
          lesson_id: string
          level: string
          options: NonNullable<Json>
          points: number
          prompt: string
          question_type: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feedback?: NonNullable<Json>
          id?: string
          lesson_id: string
          level?: string
          options?: NonNullable<Json>
          points?: number
          prompt: string
          question_type?: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          feedback?: NonNullable<Json>
          id?: string
          lesson_id?: string
          level?: string
          options?: NonNullable<Json>
          points?: number
          prompt?: string
          question_type?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "jgt_quiz_questions_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "jgt_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_progress: {
        Row: {
          completed_at: string | null
          id: string
          last_position_seconds: number
          lesson_id: string
          progress_percent: number
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id?: string
          last_position_seconds?: number
          lesson_id: string
          progress_percent?: number
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          id?: string
          last_position_seconds?: number
          lesson_id?: string
          progress_percent?: number
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          category: string | null
          content: NonNullable<Json>
          created_at: string
          day_number: number
          id: string
          is_published: boolean
          summary: string | null
          title: string
          updated_at: string
          video_urls: string[]
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content?: NonNullable<Json>
          created_at?: string
          day_number: number
          id?: string
          is_published?: boolean
          summary?: string | null
          title: string
          updated_at?: string
          video_urls?: string[]
        }
        Update: {
          category?: string | null
          content?: NonNullable<Json>
          created_at?: string
          day_number?: number
          id?: string
          is_published?: boolean
          summary?: string | null
          title?: string
          updated_at?: string
          video_urls?: string[]
        }
        Relationships: []
      }
      memberships: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          level: string | null
          plan: string
          provider: string | null
          provider_customer_id: string | null
          provider_subscription_id: string | null
          starts_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          level?: string | null
          plan: string
          provider?: string | null
          provider_customer_id?: string | null
          provider_subscription_id?: string | null
          starts_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          level?: string | null
          plan?: string
          provider?: string | null
          provider_customer_id?: string | null
          provider_subscription_id?: string | null
          starts_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      jgt_founding_100_places_remaining: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_jgt_lesson_id: { Args: { p_day_number: number }; Returns: string }
      get_jgt_lesson_index: {
        Args: Record<PropertyKey, never>
        Returns: {
          day_number: number
          lesson_id: string
        }[]
      }
      get_jgt_lesson_publish_state: {
        Args: { p_day_number: number }
        Returns: boolean
      }
      submit_jgt_quiz: {
        Args: { p_answers: Json; p_lesson_id: string }
        Returns: Json
      }
    }
    Enums: {
      jgt_membership_status:
        | "pending"
        | "active"
        | "past_due"
        | "canceled"
        | "expired"
      jgt_membership_tier:
        | "beginner"
        | "intermediate"
        | "advanced"
        | "complete"
        | "lifetime"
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
      jgt_membership_status: [
        "pending",
        "active",
        "past_due",
        "canceled",
        "expired",
      ],
      jgt_membership_tier: [
        "beginner",
        "intermediate",
        "advanced",
        "complete",
        "lifetime",
      ],
    },
  },
} as const
