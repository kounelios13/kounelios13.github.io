---
title: "ClassReflectionKit"
description: "A .NET library that reads C# source files and gives you their classes and properties, without compiling or loading anything."
icon: /images/projects/classreflectionkit.svg
platform: ".NET 8"
tech: ["C#", Roslyn, NuGet]
github: "https://github.com/kounelios13/ClassReflectionKit"
links:
  - label: "Package on NuGet"
    url: "https://www.nuget.org/packages/ClassReflectionKit"
featured: false
order: 6
---

Generating TypeScript types from C# models shouldn't require building the whole solution first. ClassReflectionKit parses the source text and hands back simple class and property models you can transform.

## What it's for

- Generating client types from server models.
- Cleaning up classes produced by old SOAP and WSDL tools, such as folding `FooSpecified` flags into nullable properties.
- Feeding your own templates.

## Install

```bash
dotnet add package ClassReflectionKit
```

It reads syntax only. It won't resolve symbols across assemblies, which is what keeps it small and quick to run.
