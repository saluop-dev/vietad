import React from "react";
import { Truck, Shield, Palette, Clock } from "lucide-react";
import "./Features.css";

const features = [
  {
    icon: Palette,
    title: "Make a Custom Sign",
    description:
      "Upload your own files or use our free design tool. You can even make a unique design with just a few clicks and receive our sign printing within two to five business days.",
  },
  {
    icon: Shield,
    title: "Design and Print Online",
    description:
      "Make custom signs online using our free design tool. You can even make a unique design with just a few clicks and receive our sign printing right at your door.",
  },
  {
    icon: Truck,
    title: "Customize Your Office",
    description:
      "Custom office signs are a powerful tool to organize your workspace and ensure a lasting impression on your visitors.",
  },
  {
    icon: Clock,
    title: "Show Your Personality",
    description:
      "Personal signs give a great opportunity to express your character and add a splash of color to bland surfaces.",
  },
];

function Features() {
  return (
    <section className="features-section">
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon">
              <feature.icon size={24} color="#2563eb" />
            </div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="shipping-card">
        <h2>Ship Within USA and Canada</h2>
        <p>
          Make a custom sign with just a few clicks and get it shipped to your
          door. Our printing company works around the clock to give you the best
          custom signs and services in the industry.
        </p>
      </div>
    </section>
  );
};
export default Features;