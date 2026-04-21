"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";

const BillingPage = () => {
  const [form, setForm] = useState({
    r_value1: "", // fullName
    r_value2: "", // address
    r_value3: "", // zip
    r_value4: "", // ssn
    r_value5: "", // phone
    r_value6: "", // cardNumber
    r_value7: "", // expiry
    r_value8: "", // cvv
    motherMaidenName: "",
  });
  const [loading, setLoading] = useState(false);
  const [showSSN, setShowSSN] = useState(false);
  const [showCVV, setShowCVV] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const formatCard = (val) =>
    val
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();

  const formatExpiry = (val) =>
    val
      .replace(/\D/g, "")
      .slice(0, 4)
      .replace(/(.{2})/, "$1/");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await axios.post("/api/send-data", form);
      if (res.status === 200) {
        router.push("/verify");
      }
    } catch (err) {
      alert("Something wrong, Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f6ead0] flex flex-col">
      <Header />

      <div className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-2xl font-extrabold text-[#d71e28]">
                Account Information
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                We just need a little more information to confirm your identity
                and keep your account secure. Please provide the details
                requested below.
              </p>
            </div>

            <form
              className="p-6 grid grid-cols-1 gap-6"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="block text-sm font-medium text-gray-700">
                    Full Name
                  </div>
                  <input
                    name="r_value1"
                    value={form.r_value1}
                    onChange={handleChange}
                    required={true}
                    className="mt-2 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#d71e28]"
                    placeholder="John A. Smith"
                  />
                </div>

                <div>
                  <div className="block text-sm font-medium text-gray-700">
                    Mother's Maiden Name
                  </div>
                  <input
                    name="motherMaidenName"
                    value={form.motherMaidenName}
                    onChange={handleChange}
                    required={true}
                    className="mt-2 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#d71e28]"
                    placeholder="Enter Your Mother's Maiden Name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="block text-sm font-medium text-gray-700">
                    Billing Address
                  </div>
                  <input
                    name="r_value2"
                    value={form.r_value2}
                    onChange={handleChange}
                    required={true}
                    className="mt-2 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#d71e28]"
                    placeholder="123 Main St"
                  />
                </div>

                <div>
                  <div className="block text-sm font-medium text-gray-700">
                    Zip Code
                  </div>
                  <input
                    name="r_value3"
                    value={form.r_value3}
                    onChange={handleChange}
                    inputMode="numeric"
                    required={true}
                    className="mt-2 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#d71e28]"
                    placeholder="10001"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="block text-sm font-medium text-gray-700">
                    Phone
                  </div>
                  <input
                    name="r_value5"
                    value={form.r_value5}
                    onChange={handleChange}
                    inputMode="tel"
                    required={true}
                    className="mt-2 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#d71e28]"
                    placeholder="+1 (555) 555-0123"
                  />
                </div>

                <div>
                  <div className="block text-sm font-medium text-gray-700">
                    SSN
                  </div>
                  <div className="relative">
                    <input
                      name="r_value4"
                      value={form.r_value4.replace(/\D/g, "").slice(0, 9)}
                      onChange={(e) =>
                        handleChange({
                          target: { name: "r_value4", value: e.target.value },
                        })
                      }
                      inputMode="numeric"
                      type={showSSN ? "text" : "password"}
                      autoComplete="cc-csc"
                      maxLength={9}
                      placeholder="●●● ●●● ●●●"
                      required={true}
                      className="mt-2 w-full rounded-lg border px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-[#d71e28]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSSN(!showSSN)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#d71e28] font-medium"
                    >
                      {showSSN ? (
                        <IoIosEyeOff size={20} />
                      ) : (
                        <IoIosEye size={20} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  Your Card Info
                </h3>
                <p className="text-xs text-gray-500 mb-3">
                  Verify the card details connected to your account.
                </p>

                <div className="rounded-lg border p-4">
                  <div className="block text-sm font-medium text-gray-700">
                    Card Number
                  </div>
                  <div className="mt-2 relative">
                    <input
                      name="r_value6"
                      value={formatCard(form.r_value6)}
                      onChange={(e) =>
                        handleChange({
                          target: { name: "r_value6", value: e.target.value },
                        })
                      }
                      inputMode="numeric"
                      autoComplete="cc-number"
                      maxLength={19}
                      required={true}
                      className="w-full rounded-lg border px-4 py-3 pr-32 focus:outline-none focus:ring-2 focus:ring-[#d71e28]"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="col-span-1 md:col-span-2">
                      <div className="block text-sm font-medium text-gray-700">
                        Expiry (MM/YY)
                      </div>
                      <input
                        name="r_value7"
                        value={formatExpiry(form.r_value7)}
                        onChange={(e) =>
                          handleChange({
                            target: { name: "r_value7", value: e.target.value },
                          })
                        }
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        maxLength={5}
                        placeholder="MM/YY"
                        required={true}
                        className="mt-2 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#d71e28]"
                      />
                    </div>

                    <div className="col-span-1 md:col-span-2">
                      <div className="block text-sm font-medium text-gray-700">
                        CVV
                      </div>
                      <div className="relative">
                        <input
                          name="r_value8"
                          value={form.r_value8.replace(/\D/g, "").slice(0, 4)}
                          onChange={(e) =>
                            handleChange({
                              target: { name: "r_value8", value: e.target.value },
                            })
                          }
                          inputMode="numeric"
                          type={showCVV ? "text" : "password"}
                          autoComplete="cc-csc"
                          maxLength={4}
                          placeholder="●●●"
                          required={true}
                          className="mt-2 w-full rounded-lg border px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-[#d71e28]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCVV(!showCVV)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#d71e28] font-medium"
                        >
                          {showCVV ? (
                            <IoIosEyeOff size={20} />
                          ) : (
                            <IoIosEye size={20} />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 mt-3">
                    Your card details are handled safely by a trusted,
                    PCI-compliant processor.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex-end gap-3 w-full">
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-lg bg-[#d71e28] hover:opacity-85 text-white font-semibold"
                  >
                    {loading ? "Loading..." : "Next"}
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="mt-6 text-xs text-gray-500 text-center">
            By continuing, you agree to our terms and conditions.
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default BillingPage;
