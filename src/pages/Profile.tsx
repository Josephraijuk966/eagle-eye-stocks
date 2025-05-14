
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Layout from "@/components/Layout/Layout";
import { angelOneService } from "@/services/angelOneService";
import { toast } from "sonner";

interface ProfileData {
  name: string;
  clientCode: string;
  email: string;
  mobile: string;
  pan: string;
}

const Profile = () => {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfileData = async () => {
      setIsLoading(true);
      try {
        // Check if API key is configured
        const apiKey = localStorage.getItem("angelOneApiKey");
        if (!apiKey) {
          toast.error("API key not configured. Please set your API key first.");
          navigate("/api-config");
          return;
        }

        const response = await angelOneService.getProfileDetails();
        if (response && response.data) {
          const profile = response.data;
          setProfileData({
            name: profile.name || "N/A",
            clientCode: profile.clientcode || "N/A",
            email: profile.emailid || user?.email || "N/A",
            mobile: profile.mobileno || "N/A",
            pan: profile.pan || "N/A",
          });
        }
      } catch (error) {
        console.error("Error fetching profile data:", error);
        toast.error("Failed to load profile data. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfileData();
  }, [navigate, user]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your account details from Angel One</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoading ? (
                <>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[200px]" />
                    <Skeleton className="h-6 w-[300px]" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[200px]" />
                    <Skeleton className="h-6 w-[300px]" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[200px]" />
                    <Skeleton className="h-6 w-[300px]" />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{profileData?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Client Code</p>
                    <p className="font-medium">{profileData?.clientCode}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{profileData?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Mobile</p>
                    <p className="font-medium">{profileData?.mobile}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">PAN</p>
                    <p className="font-medium">{profileData?.pan}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Account Status</CardTitle>
              <CardDescription>Your trading account status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
                <p>Your account is active</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
