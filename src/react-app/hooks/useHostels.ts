import { useState, useEffect } from "react";
import { Hostel } from "@/shared/types";

export function useHostels() {
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHostels = async () => {
    try {
      const response = await fetch("/api/hostels");
      if (response.ok) {
        const data = await response.json();
        setHostels(data);
      }
    } catch (error) {
      console.error("Failed to fetch hostels:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHostels();
  }, []);

  return { hostels, loading, refetch: fetchHostels };
}

export function useHostel(id: string) {
  const [hostel, setHostel] = useState<Hostel | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHostel = async () => {
      try {
        const response = await fetch(`/api/hostels/${id}`);
        if (response.ok) {
          const data = await response.json();
          setHostel(data);
        }
      } catch (error) {
        console.error("Failed to fetch hostel:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHostel();
  }, [id]);

  return { hostel, loading };
}
