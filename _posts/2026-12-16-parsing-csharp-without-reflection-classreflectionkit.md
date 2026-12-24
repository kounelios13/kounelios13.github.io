---
layout: post
title: "Parsing C# Classes Without Runtime Reflection: Inside ClassReflectionKit"
date: 2026-12-16 10:00:00 +0200
author: "Manos Kounelakis"
description: "How ClassReflectionKit uses Roslyn's C# syntax parser in .NET 8 to turn raw C# source files into inspectable, transformable class models without compiling or loading assemblies."
project: classreflectionkit
tags: [csharp, dotnet, roslyn, code-generation, nuget]
---

When you need to inspect C# models—for generating TypeScript DTOs, cleaning up WSDL-generated proxy classes, or scaffolding templates—the default instinct is often `System.Reflection`. The trouble with runtime reflection is everything it drags along: you have to compile the project, resolve every dependency, and load assemblies into a runtime context just to read a list of property names and types.

[**ClassReflectionKit**](https://github.com/kounelios13/ClassReflectionKit) (published on NuGet as `ClassReflectionKit` v1.0.6 for .NET 8) takes a lighter path. Despite the name, it **never loads assemblies and never uses runtime reflection**. Instead, it wraps Roslyn's C# syntax parser (`Microsoft.CodeAnalysis.CSharp`) to turn raw `.cs` files or in-memory source snippets directly into clean, transformable models.

## How the Syntax-Only Pipeline Works

You feed `ClassReflectionKitHelper` either raw strings (`InitializeFromCodeInputs`) or paths on disk (`InitializeFromFilePaths`). Each input is parsed with `CSharpSyntaxTree.ParseText`, indexed by its first namespace declaration, and queried on demand:

```csharp
using ClassReflectionKit.Extensions;
using ClassReflectionKit.Helpers;

var source = """
    namespace Example.Models;

    public class Customer
    {
        public string Name { get; set; } = string.Empty;
        public int[] OrderIds { get; set; } = [];
    }
    """;

var helper = new ClassReflectionKitHelper();
helper.InitializeFromCodeInputs(source);

foreach (var ns in helper.GetNameSpaces())
{
    foreach (var classInfo in helper.GetNSClasses(ns))
    {
        Console.WriteLine(classInfo.ToTemplateString());
    }
}
```

Each discovered class becomes a `TemplateClassInfo` containing `ClassPropertyInfo` records with normalized metadata:

- `PropName` and simplified `PropTypeName` (`int[]`, `List<Order>`, and `IEnumerable<Order>` all simplify cleanly to their inner element type with `IsArray = true`).
- `IsNullable` derived from `?` syntax on the property type.
- Caller-owned extension points: `IsCustomClass` and a `List<MetaDataInfo>` key/value bag on both classes and properties.

## Composable Transformations with Delegates

Real-world generated C# models are rarely clean. Classic SOAP/WSDL clients, for example, emit paired `Foo` and `FooSpecified` boolean properties to represent optional values, and downstream code generators often need to distinguish primitive fields from references to sibling domain classes.

Rather than baking domain-specific rules into the parser, `ClassReflectionKit` exposes two composable delegates—`ProcessClassInfo` (per class) and `ProcessNSClasses` (across an entire namespace):

```csharp
var classes = helper.GetNSClasses(
    ns,
    MarkCustomClasses(),        // namespace-wide pass: flag sibling class references
    HandleSpecifiedProperties() // per-class pass: fold *Specified flags into IsNullable
);
```

In the three-argument overload, `GetNSClasses` runs the per-class delegate on each `TemplateClassInfo` first and then hands the full list to the namespace delegate—letting cross-class relationships resolve after individual classes are normalized. For recurring pipelines, `GetClassInfo` and `GetNSClasses` are also `virtual`, so teams can package standard transforms in a derived helper class.

## Explicit Trade-Offs

Staying purely syntax-oriented keeps the library tiny, fast, and dependency-light, with clear boundaries:

- It does not perform full compilation, symbol resolution, or nullable flow analysis.
- When input syntax validity matters before parsing, `IClassReflectionKitHelper.IsCodeSnippetValid` checks Roslyn diagnostics for error-severity issues without attempting a full build.
- Built-in `ToTemplateString()` is intentionally minimal—giving you a clean starting point while leaving custom renderers free to consume `TemplateClassInfo` and `MetaDataInfo` however they want.

Install it via NuGet (`dotnet add package ClassReflectionKit --version 1.0.6`) or browse the source and demo project at [**kounelios13/ClassReflectionKit**](https://github.com/kounelios13/ClassReflectionKit).
