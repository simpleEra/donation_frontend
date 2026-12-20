"use client";

import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  CheckCircle,
  Globe,
  ArrowLeft,
  Heart,
  Loader2,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CharityInquiryForm } from "@/components/form/charityInquiryForm";
import {
  useGetCharitiesQuery,
  useGetSingleCharityQuery,
} from "@/lib/reudx/fetchers/charity/charityApi";

export default function CharityDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const charityId = params.id as string;
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const { data: singleData, isLoading, error } = useGetSingleCharityQuery(charityId);
  const charity = singleData?.data;

  const { data: listData } = useGetCharitiesQuery({ page: 1, limit: 8 });
  const relatedCharities = (listData?.data || []).filter((c: any) => c.id !== charityId);

  if (isLoading) {
    return (
      <div>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error || !charity || !charity.active) {
    return (
      <div>
        <Header />
        <div className="min-h-[70vh] bg-gradient-to-b from-muted/40 to-white flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-white text-muted-foreground shadow-sm ring-1 ring-border">
              <Search className="size-7" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Charity Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The charity you're looking for doesn't exist or is no longer active.
            </p>
            <Button onClick={() => router.push("/charity")}>
              <ArrowLeft className="w-4 h-4" />
              Back to Charities
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-muted/40 to-white">
        {/* Hero Banner */}
        <div className="relative h-56 sm:h-72 md:h-96 w-full">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={charity.banner || charity.logo}
              alt={charity.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
          </div>
          <div className="absolute -bottom-10 left-1/2 z-10 w-full max-w-5xl -translate-x-1/2 px-4 sm:px-6 md:-bottom-12">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white shadow-xl p-1.5 ring-4 ring-white">
              <img
                src={charity.logo}
                alt={charity.name}
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto px-4 sm:px-6 pt-16 pb-12 md:pt-20 md:pb-16">
          <div className="max-w-5xl mx-auto">
            {/* Header Section */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between mb-8">
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                    {charity.name}
                  </h1>
                  {charity.verified && (
                    <span className="inline-flex items-center gap-1 bg-primary/10 text-primary-strong ring-1 ring-primary/20 px-2.5 py-1 rounded-full text-sm font-semibold">
                      <CheckCircle className="w-4 h-4" />
                      Verified
                    </span>
                  )}
                </div>
                {charity.mission && (
                  <p
                    className="text-primary-strong text-lg italic mt-2 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: charity.mission }}
                  />
                )}
              </div>
              <div className="flex shrink-0 gap-3">
                {charity.website && (
                  <Button asChild variant="outline" size="lg">
                    <a
                      href={charity.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Globe className="w-4 h-4" />
                      Website
                    </a>
                  </Button>
                )}
                <Button size="lg" onClick={() => setIsInquiryOpen(true)}>
                  <Heart className="w-4 h-4" />
                  Support
                </Button>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl border border-border/70 shadow-sm p-6 sm:p-8 mb-6">
              <h2 className="text-lg font-semibold text-foreground mb-3">About Us</h2>
              <div
                className="text-foreground/75 leading-relaxed prose max-w-none"
                dangerouslySetInnerHTML={{ __html: charity.description || "" }}
              />
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-2xl border border-border/70 shadow-sm p-6 sm:p-8 mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-5">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {charity.address && (
                  <div className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><MapPin className="w-4 h-4" /></span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Address</p>
                      <p className="mt-0.5 text-foreground">{charity.address}</p>
                    </div>
                  </div>
                )}
                {charity.email && (
                  <div className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Mail className="w-4 h-4" /></span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Email</p>
                      <a href={`mailto:${charity.email}`} className="mt-0.5 block break-all text-primary hover:underline">
                        {charity.email}
                      </a>
                    </div>
                  </div>
                )}
                {charity.phone && (
                  <div className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Phone className="w-4 h-4" /></span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Phone</p>
                      <a href={`tel:${charity.phone}`} className="mt-0.5 block break-all text-primary hover:underline">
                        {charity.phone}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Related Charities Carousel */}
            {relatedCharities.length > 0 && (
              <div className="mt-12">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">You might also like</h2>
                  <Link
                    href="/charity"
                    className="text-primary hover:text-primary-strong text-sm font-medium flex items-center gap-1"
                  >
                    View all
                    <ArrowLeft className="w-4 h-4 rotate-180" />
                  </Link>
                </div>

                <Carousel opts={{ align: "start", loop: true }} className="w-full">
                  <CarouselContent className="-ml-4">
                    {relatedCharities.map((related: any) => (
                      <CarouselItem
                        key={related.id}
                        className="pl-4 basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                      >
                        <Link
                          href={`/charity/${related.id}`}
                          className="group block h-full overflow-hidden rounded-2xl border border-border/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg"
                        >
                          <div className="relative h-40 overflow-hidden">
                            <img
                              src={related.logo}
                              alt={related.name}
                              className="w-full h-full object-cover transition-transform group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition" />
                          </div>
                          <div className="p-4">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="font-semibold text-foreground line-clamp-1">
                                {related.name}
                              </h3>
                              {related.verified && (
                                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                              )}
                            </div>
                            <div
                              className="text-muted-foreground text-sm line-clamp-2"
                              dangerouslySetInnerHTML={{ __html: related.description || "" }}
                            />
                            <div className="mt-3 text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                              Learn more
                              <ArrowLeft className="w-3 h-3 rotate-180" />
                            </div>
                          </div>
                        </Link>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden md:flex -left-3" />
                  <CarouselNext className="hidden md:flex -right-3" />
                </Carousel>
              </div>
            )}
          </div>
        </div>
        <Footer />

        {/* Inquiry Modal */}
        <Dialog open={isInquiryOpen} onOpenChange={setIsInquiryOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Contact {charity.name}</DialogTitle>
              <DialogDescription>
                Send a message to this charity. The team will see it in their dashboard and reach out.
              </DialogDescription>
            </DialogHeader>
            <CharityInquiryForm
              charityId={charity.id}
              charityName={charity.name}
              onSuccess={() => setIsInquiryOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
