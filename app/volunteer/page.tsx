'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Clock, Truck, CheckCircle, Award, Navigation, Phone } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { StatusBadge } from '@/components/dashboard/status-badge'

export default function VolunteerDashboard() {
  const nearbyPickups = [
    {
      id: 1,
      donor: 'John Doe',
      items: 'Clothing Bundle (15 items)',
      location: '123 Main St, Dhaka',
      distance: '2.5 km away',
      scheduled: '2024-04-20, 2:00 PM',
      contact: '+880 1234 567890',
      priority: 'Normal',
      status: 'Available',
    },
    {
      id: 2,
      donor: 'Sarah Ahmed',
      items: 'Books & Educational Materials (8 items)',
      location: '456 Oak Ave, Dhaka',
      distance: '4.2 km away',
      scheduled: '2024-04-20, 3:30 PM',
      contact: '+880 9876 543210',
      priority: 'High',
      status: 'Available',
    },
    {
      id: 3,
      donor: 'Ahmed Khan',
      items: 'Kitchen Items (12 items)',
      location: '789 Pine Rd, Dhaka',
      distance: '1.8 km away',
      scheduled: '2024-04-20, 1:00 PM',
      contact: '+880 5555 555555',
      priority: 'Normal',
      status: 'Assigned',
    },
  ]

  const stats = [
    { label: 'Tasks This Week', value: '12', icon: Truck },
    { label: 'Completed', value: '9', icon: CheckCircle },
    { label: 'Rating', value: '⭐ 4.8', icon: Award },
    { label: 'Hours Volunteered', value: '48', icon: Clock },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader title="Nearby Pickups" description="Available donation pickups near you" icon={MapPin} />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, idx) => {
          const StatIcon = stat.icon
          return (
            <Card key={idx} className="gap-0 p-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                  <StatIcon className="size-[18px] text-primary" />
                </div>
              </div>
              <h3 className="mb-1 text-sm font-medium text-muted-foreground">{stat.label}</h3>
              <p className="text-2xl font-semibold tracking-tight text-foreground">{stat.value}</p>
            </Card>
          )
        })}
      </div>

      {/* Filter and Sort */}
      <Card className="gap-0 p-4">
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
            {['All', 'Nearby', 'Assigned', 'High Priority'].map((filter) => (
              <Button
                key={filter}
                variant={filter === 'All' ? 'default' : 'outline'}
                size="sm"
                className="rounded-full"
              >
                {filter}
              </Button>
            ))}
          </div>
          <div className="md:ml-auto">
            <select className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground shadow-xs outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15">
              <option>Sort by Distance</option>
              <option>Sort by Time</option>
              <option>Sort by Priority</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Pickup Cards */}
      <div className="space-y-4">
        {nearbyPickups.map((pickup) => (
          <Card key={pickup.id} className="gap-0 p-5 transition-all hover:border-primary/25 hover:shadow-md sm:p-6">
            <div className="flex flex-col lg:flex-row gap-6 items-start">
              {/* Left Section */}
              <div className="flex-1 min-w-0">
                <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row">
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{pickup.donor}</h3>
                    <p className="text-sm text-muted-foreground">{pickup.items}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <StatusBadge status={pickup.priority} label={`${pickup.priority} Priority`} tone={pickup.priority === 'High' ? 'rose' : 'blue'} />
                    <StatusBadge status={pickup.status} tone={pickup.status === 'Available' ? 'emerald' : 'amber'} />
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-start gap-2.5 text-muted-foreground">
                    <MapPin className="mt-0.5 size-4 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="text-sm font-semibold text-foreground">{pickup.location}</p>
                      <p className="text-xs text-muted-foreground">{pickup.distance}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-muted-foreground">
                    <Clock className="mt-0.5 size-4 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Scheduled</p>
                      <p className="text-sm font-semibold text-foreground">{pickup.scheduled}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Section - Actions */}
              <div className="w-full lg:w-48 flex flex-col gap-3">
                <Button className="w-full">
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </Button>
                <Button variant="outline" className="w-full">
                  <Phone className="w-4 h-4" />
                  Call Donor
                </Button>
                {pickup.status === 'Available' && (
                  <Button variant="outline" className="w-full">
                    Assign to Me
                  </Button>
                )}
                {pickup.status === 'Assigned' && (
                  <Button className="w-full">
                    Mark Collected
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Impact Stats */}
      <Card className="gap-0 border-primary/15 bg-gradient-to-br from-primary/5 to-transparent p-6">
        <h2 className="mb-5 text-base font-semibold text-foreground">Your Impact This Month</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          <div className="text-center">
            <p className="mb-1 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">120</p>
            <p className="text-sm text-muted-foreground">Items Collected</p>
          </div>
          <div className="text-center">
            <p className="mb-1 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">850+</p>
            <p className="text-sm text-muted-foreground">Beneficiaries</p>
          </div>
          <div className="text-center">
            <p className="mb-1 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">48</p>
            <p className="text-sm text-muted-foreground">Hours Served</p>
          </div>
          <div className="text-center">
            <p className="mb-1 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">⭐ 4.8</p>
            <p className="text-sm text-muted-foreground">Average Rating</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
