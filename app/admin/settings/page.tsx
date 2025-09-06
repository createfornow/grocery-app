import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage store settings and configuration</p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Store Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="store-name">Store Name</Label>
              <Input id="store-name" defaultValue="FreshFoods" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="store-description">Description</Label>
              <Textarea id="store-description" defaultValue="Fresh groceries delivered to your doorstep" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="store-email">Contact Email</Label>
              <Input id="store-email" type="email" defaultValue="contact@freshfoods.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="store-phone">Phone Number</Label>
              <Input id="store-phone" defaultValue="+91 98765 43210" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Delivery Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="delivery-fee">Delivery Fee (₹)</Label>
              <Input id="delivery-fee" type="number" defaultValue="50" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="free-delivery">Free Delivery Above (₹)</Label>
              <Input id="free-delivery" type="number" defaultValue="500" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="cod-enabled" defaultChecked />
              <Label htmlFor="cod-enabled">Enable Cash on Delivery</Label>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="razorpay-key">Razorpay Key ID</Label>
              <Input id="razorpay-key" placeholder="Enter Razorpay Key ID" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="razorpay-secret">Razorpay Secret</Label>
              <Input id="razorpay-secret" type="password" placeholder="Enter Razorpay Secret" />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button className="bg-green-600 hover:bg-green-700">Save Settings</Button>
        </div>
      </div>
    </div>
  )
}
