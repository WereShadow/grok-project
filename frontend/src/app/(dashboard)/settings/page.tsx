"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/primitives";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Settings, User, Plug, Bell, Key, Palette, Save,
  Github, Monitor, Moon, Sun, Check, Copy, Eye, EyeOff, Trash2,
} from "lucide-react";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

export default function SettingsPage() {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [slackNotifs, setSlackNotifs] = useState(false);
  const [showKey, setShowKey] = useState(false);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl space-y-6">
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile"><User className="mr-1 h-4 w-4" />Profile</TabsTrigger>
          <TabsTrigger value="integrations"><Plug className="mr-1 h-4 w-4" />Integrations</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="mr-1 h-4 w-4" />Notifications</TabsTrigger>
          <TabsTrigger value="api-keys"><Key className="mr-1 h-4 w-4" />API Keys</TabsTrigger>
          <TabsTrigger value="appearance"><Palette className="mr-1 h-4 w-4" />Appearance</TabsTrigger>
        </TabsList>

        {/* Profile */}
        <TabsContent value="profile">
          <motion.div variants={item} className="mt-4">
            <Card>
              <CardHeader><CardTitle className="text-base">Profile Settings</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar fallback="Alex Johnson" size="lg" />
                  <div>
                    <Button variant="outline" size="sm">Change Avatar</Button>
                    <p className="text-xs text-muted-foreground mt-1">JPG, PNG or GIF. Max 2MB.</p>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className="text-sm font-medium mb-1.5 block">Full Name</label><Input defaultValue="Alex Johnson" /></div>
                  <div><label className="text-sm font-medium mb-1.5 block">Email</label><Input defaultValue="alex@lwe-platform.io" type="email" /></div>
                  <div><label className="text-sm font-medium mb-1.5 block">Department</label><Input defaultValue="Engineering" /></div>
                  <div><label className="text-sm font-medium mb-1.5 block">Role</label><Input defaultValue="Administrator" disabled className="opacity-60" /></div>
                </div>
                <div className="border-t border-border/50 pt-4">
                  <h4 className="text-sm font-medium mb-3">Change Password</h4>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div><label className="text-sm text-muted-foreground mb-1.5 block">Current Password</label><Input type="password" /></div>
                    <div><label className="text-sm text-muted-foreground mb-1.5 block">New Password</label><Input type="password" /></div>
                  </div>
                </div>
                <Button><Save className="mr-1 h-4 w-4" />Save Changes</Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Integrations */}
        <TabsContent value="integrations">
          <motion.div variants={container} initial="hidden" animate="show" className="space-y-4 mt-4">
            {[
              { name: "VS Code", desc: "IDE integration for inline knowledge", icon: Monitor, connected: true },
              { name: "IntelliJ IDEA", desc: "IDE integration for Java/Kotlin", icon: Monitor, connected: false },
              { name: "GitHub", desc: "Source control and code analysis", icon: Github, connected: true },
              { name: "Slack", desc: "Notifications and alerts", icon: Bell, connected: false },
            ].map((integration) => (
              <motion.div key={integration.name} variants={item}>
                <Card>
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <integration.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold">{integration.name}</h3>
                      <p className="text-xs text-muted-foreground">{integration.desc}</p>
                    </div>
                    {integration.connected ? (
                      <Badge variant="success"><Check className="mr-1 h-3 w-3" />Connected</Badge>
                    ) : (
                      <Button variant="outline" size="sm">Connect</Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications">
          <motion.div variants={item} className="mt-4">
            <Card>
              <CardHeader><CardTitle className="text-base">Notification Preferences</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: "Email Notifications", desc: "Receive email alerts for important events", checked: emailNotifs, onChange: setEmailNotifs },
                  { label: "Push Notifications", desc: "Browser push notifications for real-time alerts", checked: pushNotifs, onChange: setPushNotifs },
                  { label: "Slack Notifications", desc: "Send notifications to your Slack workspace", checked: slackNotifs, onChange: setSlackNotifs },
                ].map((n) => (
                  <div key={n.label} className="flex items-center justify-between rounded-lg border border-border/50 p-4">
                    <div>
                      <p className="text-sm font-medium">{n.label}</p>
                      <p className="text-xs text-muted-foreground">{n.desc}</p>
                    </div>
                    <Switch checked={n.checked} onCheckedChange={n.onChange} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* API Keys */}
        <TabsContent value="api-keys">
          <motion.div variants={item} className="mt-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">API Keys</CardTitle>
                <Button size="sm"><Key className="mr-1 h-4 w-4" />Generate New Key</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Production Key", key: "lwe_prod_sk_1a2b3c4d5e6f", created: "2026-05-01", lastUsed: "2m ago" },
                    { name: "Development Key", key: "lwe_dev_sk_7g8h9i0j1k2l", created: "2026-06-01", lastUsed: "1h ago" },
                  ].map((apiKey) => (
                    <div key={apiKey.name} className="flex items-center gap-3 rounded-lg border border-border/50 p-4">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{apiKey.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <code className="text-xs bg-muted px-2 py-0.5 rounded font-mono">
                            {showKey ? apiKey.key : "••••••••••••••••••"}
                          </code>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShowKey(!showKey)}>
                            {showKey ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6"><Copy className="h-3 w-3" /></Button>
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1">Created: {apiKey.created} · Last used: {apiKey.lastUsed}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="text-rose-500 hover:text-rose-600 hover:bg-rose-500/10"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Appearance */}
        <TabsContent value="appearance">
          <motion.div variants={item} className="mt-4">
            <Card>
              <CardHeader><CardTitle className="text-base">Appearance</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium mb-3">Theme</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { name: "Light", icon: Sun, bg: "bg-white border-2" },
                      { name: "Dark", icon: Moon, bg: "bg-slate-900 border-2 border-primary" },
                      { name: "System", icon: Monitor, bg: "bg-gradient-to-r from-white to-slate-900 border-2" },
                    ].map((theme) => (
                      <div key={theme.name} className={`cursor-pointer rounded-lg p-4 text-center transition-all hover:ring-2 hover:ring-primary ${theme.bg}`}>
                        <theme.icon className={`mx-auto h-6 w-6 mb-2 ${theme.name === "Dark" ? "text-white" : ""}`} />
                        <span className={`text-sm font-medium ${theme.name === "Dark" ? "text-white" : ""}`}>{theme.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
